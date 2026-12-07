import type { Options } from 'vanilla-calendar-pro'

// Tanggal di config: teks sesuai `format` input, `YYYY-MM-DD`, Date, atau timestamp
export type DatePickerDateValue = string | Date | number

// Config FormInputDatePicker / FormInputDateRangePicker (Bootstrap 6 Datepicker).
// Nama kunci sama dengan config datepicker lama (vanillajs-datepicker).
export interface DatePickerConfig {
    minDate?: DatePickerDateValue
    maxDate?: DatePickerDateValue
    datesDisabled?: DatePickerDateValue[]
    // 0 = Minggu ... 6 = Sabtu
    daysOfWeekDisabled?: number[]
    defaultViewDate?: DatePickerDateValue
    // Hari pertama kalender, 0 = Minggu (default) ... 6 = Sabtu
    weekStart?: number
    // Opsi lain diteruskan langsung ke vanilla-calendar-pro
    vcpOptions?: Partial<Options>
}
