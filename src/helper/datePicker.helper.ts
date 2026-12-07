import moment from 'moment'
import { DatePickerDateValue } from '@/type/datePicker.type'

const ISO_FORMAT = 'YYYY-MM-DD'

// Token format lama (vanillajs-datepicker, mis. `dd/mm/yyyy`) → token moment.
// Urutan alternatif penting: token panjang dicek lebih dulu.
const DATE_PICKER_TOKEN = /yyyy|yy|DD|D|dd|d|MM|M|mm|m/g
const MOMENT_TOKEN: Record<string, string> = {
    yyyy: 'YYYY',
    yy: 'YY',
    DD: 'dddd',
    D: 'ddd',
    dd: 'DD',
    d: 'D',
    MM: 'MMMM',
    M: 'MMM',
    mm: 'MM',
    m: 'M',
}

export const datePickerMomentFormat = (format: string = 'dd/mm/yyyy') =>
    format.replace(DATE_PICKER_TOKEN, (token) => MOMENT_TOKEN[token])

// Nilai form (teks sesuai `format`, ISO, Date, atau timestamp) → `YYYY-MM-DD`.
// Nilai yang tidak bisa dibaca menjadi ''.
export const datePickerToIso = (
    value: DatePickerDateValue | null | undefined,
    format: string = 'dd/mm/yyyy',
): string => {
    if (value instanceof Date || typeof value === 'number') {
        const date = moment(value)

        return date.isValid() ? date.format(ISO_FORMAT) : ''
    }

    if (!value) return ''

    const date = moment(value, datePickerMomentFormat(format), true)

    if (date.isValid()) return date.format(ISO_FORMAT)

    const iso = moment(value, ISO_FORMAT, true)

    return iso.isValid() ? iso.format(ISO_FORMAT) : ''
}

// `YYYY-MM-DD` → teks sesuai `format` (nilai yang dikirim ke form)
export const datePickerFromIso = (
    iso: string = '',
    format: string = 'dd/mm/yyyy',
): string => {
    const date = moment(iso, ISO_FORMAT, true)

    return date.isValid() ? date.format(datePickerMomentFormat(format)) : ''
}

// Tanggal di field form (Date dari kalender) → teks sesuai `format`
export const datePickerFormatDate = (
    date: Date,
    format: string = 'dd/mm/yyyy',
): string => moment(date).format(datePickerMomentFormat(format))
