import { advanceSearchDateOneMonth } from '@/param/advanceSearch.param'
import { TestAdvanceSearchType, TestMainSearchType } from '../type/test.type'

export const testMainSearch: TestMainSearchType = {
    ...advanceSearchDateOneMonth,
    companyOfficeIds: [],
    leadStatusIds: [],
}

export const testAdvanceSearch: TestAdvanceSearchType = {
    leadProbabilityIds: '',
    leadTypeIds: '',
    leadChannelIds: '',
    leadMediaIds: '',
    leadSourceIds: '',
    isDuplicate: '',
    limit: 100,
}
