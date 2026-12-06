export const FILE_TYPE_IMAGE = 'image'
export const FILE_TYPE_PDF = 'pdf'
export const FILE_TYPE_OTHER = 'other'

export const isUrlPDF = (url = '') => {
    return url.endsWith('.pdf') || url.startsWith('data:application/pdf')
}

export const isUrlImage = (url = '') => {
    const imageFormat = [
        'jpg',
        'jpeg',
        'png',
        'apng',
        'avif',
        'gif',
        'svg',
        'webp',
    ]

    return (
        url.startsWith('data:image/') ||
        imageFormat.includes(url.split('.').pop())
    )
}

export const isBlobImage = async (blob = new Blob()) => {
    const buffer = await blob.arrayBuffer()
    const bytes = new Uint8Array(buffer)

    const hex = Array.from(bytes)
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')
        .toUpperCase()

    // PNG
    if (hex.startsWith('89504E47')) return true

    // JPG / JPEG
    if (hex.startsWith('FFD8FF')) return true

    // GIF
    if (hex.startsWith('47494638')) return true

    // WEBP (RIFF header "RIFF" + "WEBP")
    if (hex.startsWith('52494646')) return true

    return false
}

export const isBlobPDF = async (blob = new Blob()) => {
    const header = await blob.slice(0, 4).arrayBuffer()
    const bytes = new Uint8Array(header)

    const hex = Array.from(bytes)
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')
        .toUpperCase()

    // PDF signature: 25 50 44 46  →  "%PDF"
    return hex.startsWith('25504446')
}

export const downloadBlob = (blob = new Blob(), filename = '') => {
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
}

export const storageLinkHeaders = (
    realPath: string | number = '',
    pathIdentifier = '',
    ownerIdentifier = '',
) => {
    const obj = {}

    if (pathIdentifier) {
        obj['PATH-IDENTIFIER'] = pathIdentifier
    }

    if (realPath) {
        obj['REAL-PATH'] = realPath
    }

    if (ownerIdentifier) {
        obj['OWNER-IDENTIFIER'] = ownerIdentifier
    }

    return obj
}
