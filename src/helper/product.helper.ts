export const calculateActualRecurringFee = (
    recurringFee: number,
    billingCycle: { billEveryNMonth: number; id: number; name: string },
): number => (recurringFee || 0) * (billingCycle?.billEveryNMonth || 1)

export const calculateMarkupFee = (
    recurringFee: number = 0,
    markup: number = 0,
): number => (recurringFee * markup) / 100
