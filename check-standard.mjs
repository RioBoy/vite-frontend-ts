#!/usr/bin/env node
// Checker standar kode GX ONE: memindai src/ untuk pelanggaran yang bisa dideteksi mekanis.
// Sumber aturan: .claude/rules/core.md dan skill gx-coding (.claude/skills/gx-coding/references/).
// Dokumentasi dan cara pakai: docs/ai-assisted.md bagian "Checker Standar".
// Pengecualian hanya lewat docs/standard-exceptions.md (tidak ada komentar abaikan per baris).
//
// Pemakaian:
//   npm run check:standard                       seluruh src/
//   npm run check:standard -- --changed [ref]    file yang berubah terhadap ref (default HEAD) + file baru
//   npm run check:standard -- --path src/page/x  hanya path tertentu (boleh diulang)
//   npm run check:standard -- --json             keluaran JSON
//
// Exit code: 0 = tidak ada error, 1 = ada error, 2 = argumen salah.
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, extname, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = dirname(fileURLToPath(import.meta.url))
const SRC_DIR = join(ROOT, 'src')
const EXCEPTIONS_FILE = 'docs/standard-exceptions.md'
const LEGACY_NAMES_FILE = 'docs/legacy-names.md'
const CODE_EXTENSIONS = ['.ts', '.tsx', '.js', '.jsx']
const MAX_USE_EFFECT = 2

// Kode → nama, tingkat, sumber aturan (wajib diperbarui jika aturan di sumber berubah)
const RULES = {
    GX01: ['no-memo-hooks', 'error', 'core.md Larangan'],
    GX02: ['no-eslint-disable-exhaustive-deps', 'error', 'core.md Larangan'],
    GX03: ['no-inline-style', 'error', 'core.md Larangan'],
    GX04: ['env-only-in-config', 'error', 'core.md Larangan'],
    GX05: [
        'import-without-extension',
        'error',
        'coding-standard.md Import > Path',
    ],
    GX06: [
        'lodash-per-function',
        'error',
        'coding-standard.md Import > Lainnya',
    ],
    GX07: ['max-two-use-effect', 'error', 'coding-standard.md useEffect'],
    GX08: ['no-cross-feature-import', 'error', 'core.md Larangan'],
    GX09: [
        'no-isempty-on-function',
        'error',
        'coding-standard.md Pola Penulisan > Komponen',
    ],
    GX10: ['file-naming', 'error', 'coding-standard.md Penamaan File'],
    GX11: ['classname-prop-prefix', 'warning', 'coding-standard.md Props'],
    GX12: ['legacy-names', 'error', 'docs/legacy-names.md'],
    GX13: [
        'no-manual-fetch',
        'warning',
        'core.md Larangan, composition.md §5 no. 8',
    ],
    GX14: ['ternary-not-and-render', 'warning', 'core.md Pola penulisan'],
    GX15: ['no-raw-clickable', 'warning', 'composition.md §5 no. 13'],
    GX16: [
        'no-shared-import-from-page',
        'warning',
        'core.md Larangan, folder-structure.md Arah dependensi',
    ],
    GX17: ['iconsax-via-iconbase', 'error', 'coding-standard.md Icon'],
    GX18: [
        'no-bootstrap5-class',
        'error',
        'docs/theme-bootstrap6.md §4, coding-standard.md Styling',
    ],
}

// Pengecualian bawaan aturan (bukan pengecualian project)
const ENV_ALLOWED_FILES = [
    'src/config/env.config.ts',
    'src/helper/base/pathFile.helper.ts',
]
const LIBRARY_CLASS_PROPS = ['buttonClass', 'inputClass', 'popupClassName']

// GX18: class Bootstrap 5 yang tidak lagi distyle Bootstrap 6 (padanan: docs/theme-bootstrap6.md §4).
// Diperiksa per token di string literal; class GX yang mirip (dropdown-action, modal-preview-*,
// text-lg, btn-small, border-sm-0) tidak cocok dengan pola di bawah.
const BS_BREAKPOINT = '(sm|md|lg|xl|xxl)'
const _bpPrefix = (breakpoint) => (breakpoint === 'xxl' ? '2xl' : breakpoint)
const BS5_CLASS_RULES = [
    [
        new RegExp(`^(col|row-cols)-${BS_BREAKPOINT}(?:-(\\w+))?$`),
        (m) =>
            `${_bpPrefix(m[2])}:${m[1]}${
                m[3] ? `-${m[3]}` : ''
            } (prefix breakpoint)`,
    ],
    [
        new RegExp(
            `^(offset|order|d|flex|justify-content|align-items|align-self|align-content|float|text|m[tbsexy]?|p[tbsexy]?|g[xy]?|gap|row-gap|column-gap)-${BS_BREAKPOINT}-([\\w-]+)$`,
        ),
        (m) => `${_bpPrefix(m[2])}:${m[1]}-${m[3]} (prefix breakpoint)`,
    ],
    [
        /^btn-(outline-)?(primary|secondary|success|danger|warning|info|light|dark|white|black|primary-brand|secondary-brand|(?:neutral|blue|gray|tint|success|danger|warning|info)-\d+)$/,
        (m) =>
            `btn-${
                m[1] ? 'outline' : 'solid'
            } theme-<warna> (mis. theme-primary, theme-danger, theme-secondary)`,
    ],
    [
        /^text-(primary|secondary|success|danger|warning|info|light|dark|muted|body|reset|white|black)$/,
        (m) =>
            m[1] === 'white' || m[1] === 'black'
                ? `text-${m[1] === 'white' ? 'white-full' : 'black-100'}`
                : `fg-${m[1]} atau token GX (text-neutral-500, text-primary-brand)`,
    ],
    [/^text-bg-[\w-]+$/, () => 'bg-<warna> text-<warna>'],
    [
        /^modal-(dialog|content|header|body|footer|title|backdrop|fullscreen|sm|lg|xl)(-[\w-]+)?$/,
        () =>
            '<dialog class="dialog"> + dialog-header/-body/-footer (lewat komponen Modal*)',
    ],
    [
        /^offcanvas-(start|end|top|bottom|header|body|title|backdrop)$/,
        () => '<dialog class="drawer"> + drawer-start/end (lewat OffCanvas*)',
    ],
    [
        /^dropdown-(menu|item|divider|header|toggle)(-[\w-]+)?$/,
        () => 'menu > menu-item (data-bs-toggle="menu")',
    ],
    [/^form-select$/, () => 'form-control di <select>'],
    [
        /^form-(check|check-input|check-label|switch)$/,
        () => 'check / radio / switch (lewat FormCheckbox, FormRadioButton)',
    ],
    [/^spinner-border-sm$/, () => 'spinner-border spinner-sm'],
    [/^card-title$/, () => 'heading biasa (h5, .title)'],
    [/^clearfix$/, () => 'd-flow-root atau flex'],
    [
        /^\w+\.bs\.(modal|offcanvas|dropdown)$/,
        () => '*.bs.dialog, *.bs.drawer, *.bs.menu',
    ],
]
// Nama komponen tunggal dianggap class hanya di atribut class/data-bs-* atau string berisi banyak class
const BS5_COMPONENT_CLASS =
    /^(modal|offcanvas|dropdown|dropup|dropend|dropstart)$/
const BS5_COMPONENT_HINT = {
    modal: 'dialog (data-bs-toggle/dismiss="dialog")',
    offcanvas: 'drawer (data-bs-toggle/dismiss="drawer")',
}
const BS5_DROPDOWN_HINT =
    'menu (data-bs-toggle="menu"; wrapper .dropdown tidak diperlukan)'
// --bs-menu-* diset oleh JS Bootstrap 6 sendiri
const BS5_CSS_VAR = /--bs-(?!menu-)[\w-]+/g
const STRING_LITERAL =
    /'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`/g
const STYLE_EXTENSIONS = ['.scss', '.css']

const _bootstrap5Hint = (token, isClassContext) => {
    for (const [pattern, hint] of BS5_CLASS_RULES) {
        const match = token.match(pattern)
        if (match) return hint(match)
    }
    if (isClassContext && BS5_COMPONENT_CLASS.test(token))
        return BS5_COMPONENT_HINT[token] ?? BS5_DROPDOWN_HINT
    return null
}

const _cssVarHint = (name) =>
    `${name} tidak dipakai Bootstrap 6; pakai --gx-* (palet GX) atau variabel komponen tanpa prefix (mis. --spinner-width)`

// Argumen
const _parseArgs = (argv) => {
    const args = { changed: null, paths: [], json: false }
    for (let i = 0; i < argv.length; i++) {
        const arg = argv[i]
        if (arg === '--json') args.json = true
        else if (arg === '--changed') {
            const next = argv[i + 1]
            args.changed = next && !next.startsWith('--') ? argv[++i] : 'HEAD'
        } else if (arg === '--path') {
            const next = argv[++i]
            if (!next) _exitUsage('--path butuh nilai')
            args.paths.push(next.replace(/\/+$/, ''))
        } else if (arg === '--help' || arg === '-h') _exitUsage()
        else _exitUsage(`Argumen tidak dikenal: ${arg}`)
    }
    return args
}

const _exitUsage = (message) => {
    if (message) console.error(message)
    console.error(
        'Pakai: node check-standard.mjs [--changed [ref]] [--path <path>]... [--json]',
    )
    process.exit(message ? 2 : 0)
}

// File
const _toRel = (abs) => relative(ROOT, abs).split(sep).join('/')

const _walk = (dir, result = []) => {
    if (!existsSync(dir)) return result
    for (const name of readdirSync(dir)) {
        const abs = join(dir, name)
        if (statSync(abs).isDirectory()) _walk(abs, result)
        else result.push(_toRel(abs))
    }
    return result
}

const _git = (args) => {
    try {
        return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' })
            .split('\n')
            .filter(Boolean)
    } catch {
        console.error(`Gagal menjalankan git ${args.join(' ')}`)
        process.exit(2)
    }
}

const _collectFiles = ({ changed, paths }) => {
    let files = _walk(SRC_DIR)
    if (changed) {
        const changedFiles = new Set([
            ..._git([
                'diff',
                '--name-only',
                '--diff-filter=d',
                changed,
                '--',
                'src',
            ]),
            ..._git(['ls-files', '--others', '--exclude-standard', 'src']),
        ])
        files = files.filter((file) => changedFiles.has(file))
    }
    if (paths.length) {
        files = files.filter((file) =>
            paths.some((path) => file === path || file.startsWith(`${path}/`)),
        )
    }
    return files
}

// Kode tanpa komentar (string dipertahankan, panjang dan baris tetap sama)
const _splitComments = (source) => {
    let code = ''
    const comments = []
    let i = 0
    let quote = null
    while (i < source.length) {
        const char = source[i]
        const next = source[i + 1]
        if (quote) {
            code += char
            // ' dan " tidak bisa melewati baris; reset supaya apostrof di teks JSX tidak merusak pembacaan
            if (char === '\n' && quote !== '`') {
                quote = null
                i++
                continue
            }
            if (char === '\\') {
                code += next ?? ''
                i += 2
                continue
            }
            if (char === quote) quote = null
            i++
            continue
        }
        if (char === "'" || char === '"' || char === '`') {
            quote = char
            code += char
            i++
            continue
        }
        if (char === '/' && (next === '/' || next === '*')) {
            const end =
                next === '/'
                    ? source.indexOf('\n', i) === -1
                        ? source.length
                        : source.indexOf('\n', i)
                    : source.indexOf('*/', i + 2) === -1
                    ? source.length
                    : source.indexOf('*/', i + 2) + 2
            const text = source.slice(i, end)
            comments.push({ index: i, text })
            code += text.replace(/[^\n]/g, ' ')
            i = end
            continue
        }
        code += char
        i++
    }
    return { code, comments }
}

const _lineAt = (text, index) => text.slice(0, index).split('\n').length

const _imports = (code) => {
    const result = []
    const pattern =
        /(?:\bfrom\s*|\bimport\s*\(\s*|^\s*import\s+)(['"])([^'"\n]+)\1/gm
    let match
    while ((match = pattern.exec(code))) {
        result.push({ specifier: match[2], index: match.index })
    }
    return result
}

// Pengecualian project
const _globToRegex = (glob) => {
    const escaped = glob
        .replace(/[.+^${}()|[\]\\]/g, '\\$&')
        .replace(/\*\*/g, '\u0000')
        .replace(/\*/g, '[^/]*')
        .replace(/\u0000/g, '.*')
    return new RegExp(`^${escaped}${glob.endsWith('/') ? '.*' : ''}$`)
}

const _readExceptions = () => {
    const abs = join(ROOT, EXCEPTIONS_FILE)
    if (!existsSync(abs)) return []
    const text = readFileSync(abs, 'utf8')
    // Hanya tabel di bawah "## Daftar"; contoh di bagian lain tidak dibaca
    const listStart = text.search(/^## Daftar\s*$/m)
    return (listStart === -1 ? text : text.slice(listStart))
        .split('\n')
        .filter((line) => line.trim().startsWith('|'))
        .map((line) =>
            line.split('|').map((cell) => cell.trim().replace(/`/g, '')),
        )
        .filter((cells) => /^GX\d{2}$/.test(cells[1] ?? '') && cells[2])
        .map((cells) => ({
            rule: cells[1],
            path: cells[2],
            regex: _globToRegex(cells[2]),
        }))
}

const _readLegacyNames = () => {
    const abs = join(ROOT, LEGACY_NAMES_FILE)
    if (!existsSync(abs)) return []
    return readFileSync(abs, 'utf8')
        .split('\n')
        .filter((line) => line.startsWith('|') && !/^\|\s*-/.test(line))
        .map((line) => line.split('|')[1] ?? '')
        .map((cell) => cell.match(/`([^`]+)`/)?.[1])
        .filter((token) => token && token !== 'Nama lama')
}

const _isPathToken = (token) => /^[\w./-]+\.(ts|tsx|js|jsx)$/.test(token)

// Aturan per file
const _checkFile = (file, legacyNames) => {
    const findings = []
    const source = readFileSync(join(ROOT, file), 'utf8')
    const { code, comments } = _splitComments(source)
    const isTsx = file.endsWith('.tsx') || file.endsWith('.jsx')
    const feature = file.match(/^src\/page\/([^/]+)\//)?.[1]
    // Layer bersama yang tidak boleh bergantung pada page/ (GX16)
    const sharedLayer = file.match(
        /^src\/(common|component|config|context|helper|hook|param|service|store|type)\//,
    )?.[1]
    const add = (rule, index, message) =>
        findings.push({ rule, file, line: _lineAt(source, index), message })
    const each = (rule, pattern, message) => {
        let match
        while ((match = pattern.exec(code)))
            add(rule, match.index, message(match))
    }

    // GX01
    each(
        'GX01',
        /\b(?:React\.)?(useCallback|useMemo|memo)\s*(?:<[^>()]*>)?\s*\(/g,
        (m) =>
            `${m[1]} dipakai; tidak boleh di kode baru/yang diedit (React Compiler)`,
    )

    // GX02
    for (const comment of comments) {
        const directive = comment.text.match(
            /eslint-disable(?:-next-line|-line)?\b([^\n]*)/,
        )
        if (!directive) continue
        const ruleNames = directive[1]
            .replace(/\*\/\s*$/, '')
            .split('--')[0]
            .trim()
        if (!ruleNames || ruleNames.includes('react-hooks/exhaustive-deps')) {
            add(
                'GX02',
                comment.index,
                'eslint-disable untuk react-hooks/exhaustive-deps (atau tanpa nama rule); biarkan warning useEffect-nya',
            )
        }
    }

    // GX03
    if (isTsx) {
        each(
            'GX03',
            /\b(style|otherStyle)\s*=\s*\{\s*\{/g,
            (m) =>
                `inline style lewat ${m[1]}={{...}}; pakai class atau helper backgroundColorAndColor<Nama>`,
        )
    }

    // GX04
    if (!ENV_ALLOWED_FILES.includes(file)) {
        each(
            'GX04',
            /\bimport\.meta\.env\b/g,
            () => 'import.meta.env hanya dibaca di config/env.config.ts',
        )
    }

    const imports = _imports(code)
    for (const { specifier, index } of imports) {
        const isLocal = specifier.startsWith('.') || specifier.startsWith('@/')

        // GX05
        if (isLocal && /\.(ts|tsx|js|jsx|mjs)$/.test(specifier)) {
            add('GX05', index, `import '${specifier}' memakai ekstensi`)
        }

        const target = isLocal
            ? specifier.startsWith('@/')
                ? `src/${specifier.slice(2)}`
                : _toRel(resolve(dirname(join(ROOT, file)), specifier))
            : ''
        const targetFeature = target.match(/^src\/page\/([^/]+)/)?.[1]

        // GX08
        if (feature && isLocal) {
            if (targetFeature && targetFeature !== feature) {
                add(
                    'GX08',
                    index,
                    `impor dari fitur lain (${targetFeature}); pindahkan ke common/`,
                )
            }
        }

        // GX16
        if (sharedLayer && targetFeature) {
            add(
                'GX16',
                index,
                `${sharedLayer}/ mengimpor dari page/${targetFeature}; pindahkan tipe/param ke common/dataPage/<domain>/ atau pakai tipe struktural`,
            )
        }
    }

    // GX06
    each(
        'GX06',
        /\bimport\s+(?:\*\s*as\s+)?[\w$]+\s+from\s*['"]lodash(?:-es)?['"]/g,
        () => "lodash diimpor utuh; pakai import { fungsi } from 'lodash'",
    )

    // GX07
    const effects = [...code.matchAll(/\b(?:React\.)?useEffect\s*\(/g)]
    // Dihitung per deklarasi tingkat atas (komponen/hook), dimulai dari baris tanpa indentasi
    const declarations = [
        ...code.matchAll(
            /^(?:export\s+(?:default\s+)?)?(?:const|let|function)\s+([\w$]+)/gm,
        ),
    ]
    for (let i = 0; i < declarations.length; i++) {
        const start = declarations[i].index
        const end = declarations[i + 1]?.index ?? code.length
        const inside = effects.filter((m) => m.index >= start && m.index < end)
        if (inside.length > MAX_USE_EFFECT) {
            add(
                'GX07',
                inside[MAX_USE_EFFECT].index,
                `${inside.length} useEffect di ${declarations[i][1]} (maks ${MAX_USE_EFFECT} per hook/komponen)`,
            )
        }
    }

    // GX09
    each(
        'GX09',
        // actions.other adalah objek fungsi tambahan (catalog.md §0), bukan function
        /\bisEmpty\s*\(\s*(?:props\.)?actions\??\.(?!other\b)[\w$]+\s*\)/g,
        () =>
            'isEmpty dipakai untuk mengecek function di actions; pakai actions.x?.() atau isFunction',
    )

    // GX11
    for (const m of code.matchAll(
        /^\s*(?:readonly\s+)?([a-z][\w$]*?(?:Class|ClassName))\??\s*:/gm,
    )) {
        const prop = m[1]
        if (LIBRARY_CLASS_PROPS.includes(prop) || /^(is|with)[A-Z]/.test(prop))
            continue
        const suffix = prop
            .replace(/Class(Name)?$/, '')
            .replace(/^\w/, (c) => c.toUpperCase())
        add(
            'GX11',
            m.index,
            `prop '${prop}' harus berawalan className (mis. className${suffix})`,
        )
    }

    // GX12
    for (const token of legacyNames) {
        if (_isPathToken(token)) continue
        const pattern = /^[\w$-]+$/.test(token)
            ? new RegExp(
                  `(?<![\\w$-])${token.replace(/[$-]/g, '\\$&')}(?![\\w$-])`,
                  'g',
              )
            : new RegExp(token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')
        let match
        while ((match = pattern.exec(source)))
            add(
                'GX12',
                match.index,
                `nama lama '${token}' (lihat docs/legacy-names.md)`,
            )
    }

    // GX13
    if (
        /^src\/(page|common)\//.test(file) &&
        !/\/(hook|store)\//.test(file) &&
        imports.some(({ specifier }) =>
            /(^@\/service\/api|\/service\/api)/.test(specifier),
        ) &&
        /\buseState\s*[<(]/.test(code) &&
        effects.length
    ) {
        add(
            'GX13',
            effects[0].index,
            'useState + useEffect + service/api di komponen; pakai useDataListHook, useDataDetailHook, atau store',
        )
    }

    // GX14
    if (isTsx) {
        each(
            'GX14',
            /\{[^{}]*?(&&)\s*\(?\s*<[A-Za-z>]/g,
            () => 'render kondisional dengan &&; pakai ternary ... : null',
        )
    }

    // GX15
    if (isTsx && file.startsWith('src/page/')) {
        each(
            'GX15',
            /<button\b|<p\b[^>]*\bonClick\s*=/g,
            (m) =>
                `${
                    m[0].startsWith('<button') ? '<button>' : '<p onClick>'
                } mentah; pakai BtnPrimary/BtnInfo/BtnDanger atau HyperLink`,
        )
    }

    // GX17
    const iconsaxImport = code.match(
        /import\s*\{([^}]*)\}\s*from\s*['"]iconsax-react['"]/,
    )
    if (isTsx && iconsaxImport) {
        const iconNames = iconsaxImport[1]
            .split(',')
            .map((part) =>
                part
                    .trim()
                    .split(/\s+as\s+/)
                    .pop(),
            )
            .filter(Boolean)
        for (const name of iconNames) {
            each(
                'GX17',
                new RegExp(`<${name}(?=[\\s/>])`, 'g'),
                () =>
                    `<${name}> dirender langsung; pakai <IconBase icon={${name}} /> (defaultProps iconsax tidak berlaku di React 19)`,
            )
        }
    }

    // GX18
    for (const literal of code.matchAll(STRING_LITERAL)) {
        const text = literal[0].slice(1, -1)
        const before = code.slice(
            Math.max(0, literal.index - 60),
            literal.index,
        )
        const isClassContext =
            /\b(?:className\w*|class|data-bs-(?:toggle|dismiss))\s*=\s*\{?\s*$/.test(
                before,
            ) ||
            /\bjoinClassNameHelper\s*\(\s*$/.test(before) ||
            /\S\s+\S/.test(text)
        // Kutip dan tanda kurung ikut jadi pemisah: string di dalam template literal tetap terbaca
        for (const token of text.matchAll(/[^\s{}$'"`(),?]+/g)) {
            if (token[0].includes('--bs-')) continue
            const hint = _bootstrap5Hint(token[0], isClassContext)
            if (hint)
                add(
                    'GX18',
                    literal.index + 1 + token.index,
                    `'${token[0]}' milik Bootstrap 5 dan tidak distyle Bootstrap 6; pakai ${hint}`,
                )
        }
    }
    each('GX18', new RegExp(BS5_CSS_VAR.source, 'g'), (m) => _cssVarHint(m[0]))

    return findings
}

// Variabel --bs-* di stylesheet (GX18)
const _checkStyle = (file) => {
    const source = readFileSync(join(ROOT, file), 'utf8')
    // Komentar diganti spasi supaya posisi baris tetap
    const code = source
        .replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ' '))
        .replace(/\/\/[^\n]*/g, (c) => ' '.repeat(c.length))
    return [...code.matchAll(new RegExp(BS5_CSS_VAR.source, 'g'))].map((m) => ({
        rule: 'GX18',
        file,
        line: _lineAt(source, m.index),
        message: _cssVarHint(m[0]),
    }))
}

// Aturan penamaan file dan folder (GX10)
const _checkNaming = (files, legacyNames) => {
    const findings = []
    const add = (file, message, rule = 'GX10') =>
        findings.push({ rule, file, line: 1, message })
    const paramsDirs = new Set()

    for (const file of files) {
        const name = file.split('/').pop()
        const dirs = file.split('/').slice(0, -1)
        if (!CODE_EXTENSIONS.includes(extname(name)) || name.endsWith('.d.ts'))
            continue

        const paramsIndex = dirs.indexOf('params')
        if (paramsIndex !== -1)
            paramsDirs.add(dirs.slice(0, paramsIndex + 1).join('/'))

        const parent = dirs[dirs.length - 1]
        if (parent === 'type' && !name.endsWith('.type.ts'))
            add(file, 'file di folder type/ harus <domain>.type.ts')
        else if (parent === 'param' && !name.endsWith('.param.ts'))
            add(file, 'file di folder param/ harus <domain>.param.ts')
        else if (file.startsWith('src/path/') && !name.endsWith('.path.ts'))
            add(file, 'file di src/path/ harus <fitur>.path.ts')
        else if (
            file.startsWith('src/context/') &&
            !name.endsWith('.context.tsx')
        )
            add(file, 'file di src/context/ harus <Nama>.context.tsx')
        else if (
            (file.startsWith('src/hook/') || dirs.includes('hook')) &&
            parent !== 'type' &&
            !/^use[A-Z][\w]*\.hook\.tsx?$/.test(name)
        )
            add(file, 'file hook harus use<Nama>.hook.ts')
        else if (
            file.startsWith('src/store/') &&
            parent !== 'type' &&
            !/^use[A-Z][\w]*\.store\.ts$/.test(name) &&
            name !== '_config.store.ts'
        )
            add(file, 'file store harus use<Nama>.store.ts')
        else if (
            file.startsWith('src/page/') &&
            name.endsWith('.tsx') &&
            !name.endsWith('.page.tsx') &&
            /export\s+default\s+[\w$]+Page\b/.test(
                readFileSync(join(ROOT, file), 'utf8'),
            )
        )
            add(file, 'komponen *Page harus berada di file <Nama>.page.tsx')
    }
    for (const token of legacyNames.filter(_isPathToken)) {
        if (files.includes(`src/${token}`))
            add(
                `src/${token}`,
                `nama file lama '${token}' (lihat docs/legacy-names.md)`,
                'GX12',
            )
    }
    for (const dir of paramsDirs)
        findings.push({
            rule: 'GX10',
            file: dir,
            line: 0,
            message: 'folder params/ harus bernama param/',
        })
    return findings
}

// Laporan
const _report = (findings, excepted, fileCount, asJson) => {
    const errors = findings.filter((f) => RULES[f.rule][1] === 'error').length
    const warnings = findings.length - errors
    if (asJson) {
        console.log(
            JSON.stringify(
                {
                    summary: {
                        files: fileCount,
                        errors,
                        warnings,
                        excepted: excepted.length,
                    },
                    findings,
                    excepted,
                },
                null,
                2,
            ),
        )
        return errors
    }
    for (const code of Object.keys(RULES)) {
        const items = findings.filter((f) => f.rule === code)
        if (!items.length) continue
        const [name, level, source] = RULES[code]
        console.log(
            `\n${code} ${name} (${level}) — ${items.length} temuan · sumber: ${source}`,
        )
        for (const item of items)
            console.log(
                `  ${item.file}${item.line ? `:${item.line}` : ''}  ${
                    item.message
                }`,
            )
    }
    const exceptedByRule = Object.entries(
        excepted.reduce(
            (acc, f) => ({ ...acc, [f.rule]: (acc[f.rule] || 0) + 1 }),
            {},
        ),
    ).map(([rule, count]) => `${rule}: ${count}`)
    console.log(
        `\nTotal: ${errors} error, ${warnings} warning, ${
            excepted.length
        } dikecualikan${
            exceptedByRule.length ? ` (${exceptedByRule.join(', ')})` : ''
        } · ${fileCount} file dipindai`,
    )
    return errors
}

const args = _parseArgs(process.argv.slice(2))
const files = _collectFiles(args)
const codeFiles = files.filter((file) =>
    CODE_EXTENSIONS.includes(extname(file)),
)
const legacyNames = _readLegacyNames()
const exceptions = _readExceptions()

const styleFiles = files.filter((file) =>
    STYLE_EXTENSIONS.includes(extname(file)),
)

const all = [
    ...codeFiles.flatMap((file) => _checkFile(file, legacyNames)),
    ...styleFiles.flatMap(_checkStyle),
    ..._checkNaming(files, legacyNames),
]
const isExcepted = (finding) =>
    exceptions.some(
        (e) => e.rule === finding.rule && e.regex.test(finding.file),
    )
const findings = all.filter((finding) => !isExcepted(finding))
const excepted = all.filter(isExcepted)

const errorCount = _report(
    findings,
    excepted,
    codeFiles.length + styleFiles.length,
    args.json,
)
process.exit(errorCount ? 1 : 0)
