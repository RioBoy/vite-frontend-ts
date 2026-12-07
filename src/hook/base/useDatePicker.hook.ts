import { useEffect, useEffectEvent, useRef } from 'react'
import type { Datepicker } from 'bootstrap'
import loadBootstrapHelper from '@/helper/base/loadBootstrap.helper'
import {
    datePickerFormatDate,
    datePickerFromIso,
    datePickerToIso,
} from '@/helper/datePicker.helper'
import { UseDatePickerHook } from '../type/hook.type'

type DatepickerChangeEvent = Event & { dates?: string[] }

type DatepickerOption = NonNullable<ConstructorParameters<typeof Datepicker>[1]>

// Batas bawah: ambil tanggal yang lebih akhir; batas atas: yang lebih awal.
// Format `YYYY-MM-DD` bisa dibandingkan sebagai teks.
const _pickLater = (first: string = '', second: string = '') =>
    first > second ? first : second

const _pickEarlier = (first: string = '', second: string = '') => {
    if (!first || !second) return first || second

    return first < second ? first : second
}

// Kalender Bootstrap 6 (vanilla-calendar-pro) untuk satu input.
// Nilai form tetap teks sesuai `format`; Bootstrap bekerja dengan `YYYY-MM-DD`.
const useDatePickerHook = ({
    id,
    value = '',
    format = 'dd/mm/yyyy',
    config = {},
    minDate = '',
    maxDate = '',
    index = 0,
    isResetValue = false,
    isApplyNewConfig = true,
    isManualClearDate = false,
    onChange,
}: UseDatePickerHook) => {
    const datepickerRef = useRef<Datepicker | null>(null)
    const isInitRef = useRef<boolean>(false)

    const dateMin = _pickLater(
        datePickerToIso(config.minDate, format),
        datePickerToIso(minDate, format),
    )
    const dateMax = _pickEarlier(
        datePickerToIso(config.maxDate, format),
        datePickerToIso(maxDate, format),
    )

    // Kalender dibuat ulang saat nilai ini berubah
    const configKey = isApplyNewConfig
        ? [
              dateMin,
              dateMax,
              (config.datesDisabled || [])
                  .map((date) => datePickerToIso(date, format))
                  .join(','),
              (config.daysOfWeekDisabled || []).join(','),
              datePickerToIso(config.defaultViewDate, format),
              config.weekStart ?? '',
          ].join('|')
        : ''

    const _handleSelect = useEffectEvent((iso: string, event?: Event) => {
        onChange?.(datePickerFromIso(iso, format), event)
    })

    const _buildConfig = useEffectEvent((): DatepickerOption => {
        const selected = datePickerToIso(value, format)
        const viewDate = datePickerToIso(config.defaultViewDate, format)
        const [viewYear, viewMonth] = viewDate.split('-').map(Number)

        return {
            dateFormat: (date: Date) => datePickerFormatDate(date, format),
            dateMin: (dateMin || null) as DatepickerOption['dateMin'],
            dateMax: (dateMax || null) as DatepickerOption['dateMax'],
            firstWeekday: (config.weekStart ??
                0) as DatepickerOption['firstWeekday'],
            locale: 'en',
            selectedDates: selected ? [selected] : [],
            // Nilai input dibaca dari `format` oleh komponen, bukan oleh Bootstrap
            invalidDateMessage: '',
            vcpOptions: {
                ...(config.datesDisabled
                    ? {
                          disableDates: config.datesDisabled
                              .map((date) => datePickerToIso(date, format))
                              .filter(Boolean),
                      }
                    : {}),
                ...(config.daysOfWeekDisabled
                    ? {
                          disableWeekdays: config.daysOfWeekDisabled as Array<
                              0 | 1 | 2 | 3 | 4 | 5 | 6
                          >,
                      }
                    : {}),
                ...(viewDate && !selected
                    ? {
                          selectedYear: viewYear,
                          selectedMonth: (viewMonth - 1) as 0,
                      }
                    : {}),
                ...config.vcpOptions,
            },
        }
    })

    // Nilai dari luar (reset form, From/To diubah dari kode) → kalender
    const _syncValue = useEffectEvent(() => {
        const datepicker = datepickerRef.current

        if (!datepicker) return

        const iso = datePickerToIso(value, format)

        // Nilai belum lengkap (sedang diketik): jangan timpa input
        if (value && !iso) return

        if ((datepicker.getSelectedDates()[0] || '') !== iso) {
            datepicker.setSelectedDates(iso ? [iso] : [])
        }
    })

    useEffect(() => {
        let isActive = true
        let cleanup = () => {}

        loadBootstrapHelper().then(({ Datepicker: BootstrapDatepicker }) => {
            const element = document.getElementById(id)

            if (!isActive || !element) return

            const datepicker = new BootstrapDatepicker(element, _buildConfig())
            const dialog = element.closest('dialog')

            const _handleChange = (event: DatepickerChangeEvent) =>
                _handleSelect(event.dates?.[0] || '', event)

            const _handleClear = () => {
                datepicker.setSelectedDates([])
                _handleSelect('')
            }

            element.addEventListener('change.bs.datepicker', _handleChange)

            if (dialog && isResetValue) {
                dialog.addEventListener('hidden.bs.dialog', _handleClear)
            }

            datepickerRef.current = datepicker

            if (isInitRef.current && isManualClearDate) {
                _handleClear()
            }

            isInitRef.current = true

            cleanup = () => {
                element.removeEventListener(
                    'change.bs.datepicker',
                    _handleChange,
                )
                dialog?.removeEventListener('hidden.bs.dialog', _handleClear)
                datepicker.dispose()
                datepickerRef.current = null
            }
        })

        return () => {
            isActive = false
            cleanup()
        }
    }, [id, index, configKey])

    useEffect(() => {
        _syncValue()
    }, [value])

    const _actionClear = () => {
        datepickerRef.current?.setSelectedDates([])
        onChange?.('')
    }

    return {
        __actionClear: _actionClear,
    }
}

export default useDatePickerHook
