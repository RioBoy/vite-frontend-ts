// Vite 8 memakai interop CommonJS yang sama dengan Node: `import X from 'paket'`
// pada paket CJS hasil kompilasi ESM (punya `__esModule` + `exports.default`)
// menghasilkan objek `{ default: X }`, bukan X. Helper ini mengambil export
// default aslinya. Dipakai untuk komponen dari paket seperti itu
// (react-phone-input-2, react-nestable); jika tidak, render gagal (React #130).
const cjsDefaultHelper = <T>(module: T): T => {
    const wrapped = module as T & { default?: T }

    return typeof wrapped === 'object' &&
        wrapped !== null &&
        'default' in wrapped &&
        wrapped.default
        ? wrapped.default
        : module
}

export default cjsDefaultHelper
