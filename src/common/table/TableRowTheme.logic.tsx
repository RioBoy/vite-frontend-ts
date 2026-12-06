import { FC, ReactNode, isValidElement } from 'react'
import { isEmpty, isNull, isObject, isPlainObject } from 'lodash'
import { Loading, NotAvailable } from '@/component/general/TextDefault'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import {
    TableCell,
    TableData,
    TableRowThemeLogicProps,
} from './type/table.type'

const _isTableData = (cell: TableCell): cell is TableData =>
    isPlainObject(cell) && !isValidElement(cell)

const TableRowThemeLogic: FC<TableRowThemeLogicProps> = ({
    ths = [],
    tds = [],
    isLoading = false,
    children,
    isSelected = false,
    selectedId = '',
    isUseDefaultClassNameRowHead = true,
    classNameTableRowHead = '',
    classNameTableRowBody = '',
}) => {
    return (
        <>
            <div
                className={joinClassNameHelper(
                    'd-flex column-gap-3 position-sticky z-1 bg-neutral-500 p-12px',
                    isUseDefaultClassNameRowHead ? 'top-142px' : '',
                    classNameTableRowHead,
                )}>
                {ths.map((th, idx) => {
                    const content: ReactNode = isObject(th) ? th.content : th
                    const className = isObject(th) ? th.className || '' : ''
                    const attribute =
                        isObject(th) && isObject(th.attribute)
                            ? th.attribute
                            : {}

                    return !isNull(content) ? (
                        <div
                            className={className || 'md:col'}
                            key={idx}
                            {...attribute}>
                            <div className="fw-500 mb-0">{content}</div>
                        </div>
                    ) : null
                })}
            </div>

            {isLoading ? (
                <Loading withSpinner classNameContent="py-4" />
            ) : !isEmpty(children) ? (
                children
            ) : tds?.length && !isEmpty(tds) ? (
                tds.map((dataTd, indexTd) => {
                    const conditionSelected =
                        isSelected && indexTd === selectedId

                    return (
                        <div
                            className={joinClassNameHelper(
                                'd-flex border-bottom border-dashed hover-row-table py-3 px-12px',
                                classNameTableRowBody,
                                {
                                    'table-active': conditionSelected,
                                },
                            )}
                            key={indexTd}>
                            {dataTd.map((cell, index) => {
                                const isData = _isTableData(cell)
                                const content = isData ? cell.content : cell
                                const className = isData
                                    ? cell.className || ''
                                    : ''
                                const attribute =
                                    isData && isObject(cell.attribute)
                                        ? cell.attribute
                                        : {}

                                return (
                                    <div
                                        className={className || 'md:col'}
                                        key={index}
                                        {...attribute}>
                                        {content}
                                    </div>
                                )
                            })}
                        </div>
                    )
                })
            ) : (
                <NotAvailable />
            )}
        </>
    )
}

export default TableRowThemeLogic
