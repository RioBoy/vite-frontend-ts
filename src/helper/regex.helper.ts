export const checkRegexLat = (value: string): boolean => {
    const latRegex = new RegExp(
        /^(-?[1-8]?\d(?:\.\d{1,18})?|90(?:\.0{1,18})?)$/,
    )

    return latRegex.test(value)
}

export const checkRegexLng = (value: string): boolean => {
    const lngRegx = new RegExp(
        /^(-?(?:1[0-7]|[1-9])?\d(?:\.\d{1,18})?|180(?:\.0{1,18})?)$/,
    )

    return lngRegx.test(value)
}
