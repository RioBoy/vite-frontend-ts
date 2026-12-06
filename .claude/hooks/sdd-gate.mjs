// SDD gate: PreToolUse hook untuk Edit/Write/MultiEdit.
// Meminta konfirmasi user (permissionDecision "ask") saat file di src/ akan diubah
// pada branch feature/<scope> yang belum punya plan Approved / In Progress.
// Aturan lengkap: .claude/skills/sdd/SKILL.md bagian Aturan Gerbang.
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, relative, resolve, sep } from 'node:path'

const OPEN_STATUSES = ['Approved', 'In Progress']

const _readStdin = () => {
    try {
        return JSON.parse(readFileSync(0, 'utf8'))
    } catch {
        return null
    }
}

const _readStatus = (file) => {
    if (!existsSync(file)) return null
    const match = readFileSync(file, 'utf8').match(
        /^\|\s*Status\s*\|\s*([^|]+?)\s*\|/m,
    )
    return match ? match[1].replace(/`/g, '').trim() : null
}

const _currentBranch = (cwd) => {
    try {
        return execFileSync('git', ['branch', '--show-current'], {
            cwd,
            encoding: 'utf8',
        }).trim()
    } catch {
        return ''
    }
}

const _isInitialized = (root) => {
    try {
        return !['vite-frontend-ts', 'boilerplate-vite-ts'].includes(
            JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).name,
        )
    } catch {
        return true
    }
}

const _ask = (reason) => {
    process.stdout.write(
        JSON.stringify({
            hookSpecificOutput: {
                hookEventName: 'PreToolUse',
                permissionDecision: 'ask',
                permissionDecisionReason: `[SDD gate] ${reason} Setujui hanya jika ini perbaikan yang diminta langsung atau placeholder coming-soon.`,
            },
        }),
    )
    process.exit(0)
}

const input = _readStdin()
const filePath = input?.tool_input?.file_path
if (!filePath) process.exit(0)

const root = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd()
const rel = relative(root, resolve(root, filePath))
if (!rel.startsWith(`src${sep}`)) process.exit(0)

// Boilerplate sendiri dan proses init-service tidak dibatasi
if (!_isInitialized(root)) process.exit(0)

// Di luar branch fitur (fix/*, chore/*, dll.) gerbang hanya lewat aturan CLAUDE.md
const branch = _currentBranch(root)
const scope = branch.match(/^feature\/(.+)$/)?.[1]
if (!scope) process.exit(0)

const specsDir = join(root, 'docs', 'specs')
const folder = existsSync(specsDir)
    ? readdirSync(specsDir).find(
          (name) => /^\d{3}-/.test(name) && name.slice(4) === scope,
      )
    : null
if (!folder)
    _ask(
        `Branch feature/${scope} belum punya spec di docs/specs/NNN-${scope}/.`,
    )

const featureDir = join(specsDir, folder)
const planStatus = _readStatus(join(featureDir, 'plan.md'))
const specStatus = _readStatus(join(featureDir, 'spec.md'))
if (OPEN_STATUSES.includes(planStatus)) process.exit(0)
if (specStatus === 'Coming Soon') process.exit(0)

const changeDir = join(featureDir, 'change')
const hasOpenChange =
    existsSync(changeDir) &&
    readdirSync(changeDir)
        .filter((name) => name.endsWith('.md'))
        .some((name) =>
            OPEN_STATUSES.includes(_readStatus(join(changeDir, name))),
        )
if (hasOpenChange) process.exit(0)

_ask(
    `${folder}: spec ${specStatus || '-'}, plan ${
        planStatus || '-'
    }, tidak ada change Approved/In Progress.`,
)
