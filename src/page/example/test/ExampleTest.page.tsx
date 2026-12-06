import { cloneDeep } from 'lodash'
import useDataListHook from '@/hook/base/useDataList.hook'
import { apiLead } from '@/service/api/sales/lead.api'
import CardListData from '@/component/card/CardListData'
import AdvanceSearch from '@/component/general/AdvanceSearch'
import useLeadStatusStore from '@/store/sales/useLeadStatus.store'
import Pagination from '@/component/general/Pagination'
import { configDefaultPagination } from '@/config/pagination.config'
import { isShowPagination } from '@/helper/condition.helper'
import { testAdvanceSearch, testMainSearch } from './param/test.param'
import TestTableData from './component/TestTableData'

const ExampleTestPage = () => {
    const {
        __list,
        __search,
        __isLoading,
        __pagination,
        __actionPagination,
        __actionClear,
        __actionChange,

        __countAdvance,
        __isUseSearch,
        __actionCountAdvance,
        __actionSetIsUseSearch,
        __actionClearCount,
    } = useDataListHook({
        urlAPI: apiLead.list,
        advancedSearch: {
            ...cloneDeep(testMainSearch),
            ...cloneDeep(testAdvanceSearch),
        },
    })

    const { __list: leadStatus } = useLeadStatusStore({ isFormatList: false })

    return (
        <>
            <CardListData title="Lead Manage">
                <AdvanceSearch
                    formRequest={__search}
                    formAdvanceSearch={testAdvanceSearch}
                    countAdvance={__countAdvance}
                    isUseSearch={__isUseSearch}
                    isLoading={__isLoading}
                    isUsePrevState
                    actions={{
                        clear: __actionClear,
                        pagination: __actionPagination,
                        change: __actionChange,
                        countAdvance: __actionCountAdvance,
                        setIsUseSearch: __actionSetIsUseSearch,
                        clearCount: __actionClearCount,
                    }}
                    companyOfficeName="companyOfficeIds"
                    statusName="leadStatusIds"
                    statusList={leadStatus.map((vm) => ({
                        label: vm.name,
                        value: Number(vm.id),
                    }))}
                    isAdvance={false}
                />

                <TestTableData list={__list} isLoading={__isLoading} />

                {isShowPagination(__isLoading, __list, __pagination) ? (
                    <Pagination
                        onMove={(step) => __actionPagination(step)}
                        className="mt-2"
                        pagination={configDefaultPagination(
                            __pagination,
                            'totalPage',
                        )}
                    />
                ) : null}
            </CardListData>
        </>
    )
}

export default ExampleTestPage
