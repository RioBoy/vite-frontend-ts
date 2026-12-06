export const numberFormat = (
    value: number = 0,
    config: Intl.NumberFormatOptions = { style: 'decimal' },
): string => {
    return new Intl.NumberFormat('id-ID', config).format(value)
}

export const percentageFormat = (value: number = 0): string => {
    return `${numberFormat(value)}%`
}

export const isFormatEmailValid = (email: string = ''): boolean => {
    const pattern =
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/

    return pattern.test(email)
}
