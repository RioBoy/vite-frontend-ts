import moment from 'moment'
import { AdvanceSearchDateOneMonthType } from '@/type/advanceSearch.type'

export const advanceSearchDateOneMonth: AdvanceSearchDateOneMonthType = {
    fromDate: moment().subtract({ months: 1 }).format('DD/MM/YYYY'),
    toDate: moment().format('DD/MM/YYYY'),
}
