import moment, { Moment, unitOfTime } from 'moment'
import actionModal from './base/actionModal.helper'

export const actionFormatDateStrict = (
    value: string | Moment = '',
    format: string = 'DD MMM YYYY',
    baseFormat: string = 'DD/MM/YYYY',
) => {
    return moment(value, baseFormat).format(format)
}

export const oneTypeFormatDate = (
    value: string | moment.Moment = '',
    baseFormat: string = 'DD/MM/YYYY',
) => {
    return moment(value).format(baseFormat)
}

export const dateDifference = (
    fromDate: string,
    toDate: string,
    unitOfTime: unitOfTime.Diff = 'months',
    formatDefault: string = 'YYYY-MM',
) => {
    // ========== BASE FORMAT
    const baseFormat = 'DD/MM/YYYY'
    const baseFromDate = moment(fromDate, baseFormat, true)
    const baseToDate = moment(toDate, baseFormat, true)

    // ========== FORMAT TO CALCULATE
    const convertFromDate = oneTypeFormatDate(baseFromDate, formatDefault)
    const convertToDate = oneTypeFormatDate(baseToDate, formatDefault)

    // Start date
    const startDate = moment(convertFromDate)

    // End date
    const endDate = moment(convertToDate)

    // Calculate the difference in unitOfTime (months)
    const calculate = endDate.diff(startDate, unitOfTime)

    // console.log('calculate: ', calculate)

    return calculate
}

// ==== With Timezone =====

export const convertDateISO8601 = (
    value: string | moment.Moment = '',
    format: string = 'DD/MM/YYYY',
    utcOffset: number = 8, // WITA
) => {
    return moment.utc(value).utcOffset(utcOffset).format(format)
}

export const convertDateWithTimeISO8601 = (
    value: string | moment.Moment = '',
    utcOffset: number = 8, // WITA
) => {
    return convertDateISO8601(value, 'DD/MM/YYYY HH:mm', utcOffset)
}

type MaxMonthModalConfirmConfigHandle = {
    idModal: string
    idMaxRange: string
    unitOfTime?: unitOfTime.Diff
    formatDefault?: string
    maxDateRange?: number
}

type MaxMonthModalConfirmAction = {
    handleSubmit?: () => void
}

export const checkMaxMonthModalConfirm = async (
    fromDate: string,
    toDate: string,
    configHandle: MaxMonthModalConfirmConfigHandle,
    actions: MaxMonthModalConfirmAction = {},
) => {
    const config = {
        unitOfTime: 'months' as unitOfTime.Diff,
        formatDefault: 'YYYY-MM',
        maxDateRange: 1,
        ...configHandle,
    }

    const countDateRange = dateDifference(
        fromDate,
        toDate,
        config.unitOfTime,
        config.formatDefault,
    )

    if (config.maxDateRange >= countDateRange) {
        actions.handleSubmit?.()
    } else {
        // close current modal
        await actionModal(config.idModal, true)

        // open max range modal
        await actionModal(config.idMaxRange, false)
    }
}
