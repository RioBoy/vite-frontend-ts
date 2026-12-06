import { FC } from 'react'
import AdvanceSearch from '@/component/general/AdvanceSearch'
import { BtnPrimary } from '@/component/general/Button'
import { SidebarSecondLayoutProps } from './type/layout.type'

const SidebarSecondLayout: FC<SidebarSecondLayoutProps> = ({
    title = 'Product Justification',

    titleActionElement = 'Add New',
    isUseActionElement = true,
    actionsElement = {
        handleClick: () => {},
    },

    isUseAdvanceSearch = true,
    search = {},
    isUsePrevState = false,

    formAdvanceSearch = {},
    isUseSearch = false,
    countAdvance = 0,

    isUseDefaultDateRange = false,
    isBranchOffice = false,

    actionsAdvanceSearch = {
        handlePagination: () => {},
        handleClear: () => {},
        handleChange: () => {},

        handleGetPrevSearch: () => {},

        handleCountAdvance: () => {},
        handleSetIsUseSearch: () => {},
        handleClearCount: () => {},
    },
    advanceSearchContent = null,

    children,
}) => {
    return (
        <div className="second-sidebar px-0 pt-0">
            <div className="wrap-top-sticky border-bottom border-base-border-mood-theme py-3">
                <div className="d-flex justify-content-between align-items-center">
                    <h6 className="fw-500 ms-3 mb-0">{title}</h6>

                    {isUseActionElement ? (
                        <BtnPrimary
                            className="btn-sm me-3"
                            handle={actionsElement.handleClick}>
                            {titleActionElement}
                        </BtnPrimary>
                    ) : null}
                </div>

                {isUseAdvanceSearch ? (
                    <div className="px-3 pt-3">
                        <AdvanceSearch
                            formRequest={search}
                            formAdvanceSearch={formAdvanceSearch}
                            countAdvance={countAdvance}
                            isUseSearch={isUseSearch}
                            actions={{
                                getDataPrevSearch: (search) =>
                                    actionsAdvanceSearch.handleGetPrevSearch(
                                        search,
                                    ),
                                pagination:
                                    actionsAdvanceSearch.handlePagination,
                                clear: actionsAdvanceSearch.handleClear,
                                change: actionsAdvanceSearch.handleChange,
                                countAdvance:
                                    actionsAdvanceSearch.handleCountAdvance,
                                setIsUseSearch:
                                    actionsAdvanceSearch.handleSetIsUseSearch,
                                clearCount:
                                    actionsAdvanceSearch.handleClearCount,
                            }}
                            isUsePrevState={isUsePrevState}
                            isSecondSidebar
                            isBranchOffice={isBranchOffice}
                            isUseDefaultDateRange={isUseDefaultDateRange}
                            columnDefaultInputText="col-10"
                            columnBtnSearch="col col-2"
                            advanceContent={advanceSearchContent}
                        />
                    </div>
                ) : null}
            </div>

            {children}
        </div>
    )
}

export default SidebarSecondLayout
