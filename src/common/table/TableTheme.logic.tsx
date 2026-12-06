import { FC, ReactNode, isValidElement } from 'react'
import { isEmpty, isNull, isObject, isPlainObject } from 'lodash'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import {
    TableCell,
    TableData,
    TableThemeLogicProps,
    TrTextLoadProps,
} from './type/table.type'

const _isTableData = (cell: TableCell): cell is TableData =>
    isPlainObject(cell) && !isValidElement(cell)

const TrTextLoad: FC<TrTextLoadProps> = ({
    isLoading = true,
    colSpan = 1,
    text = 'Loading',
    className = '',
}) => (
    <tr className="">
        <td colSpan={colSpan} className="py-4">
            <h4
                className={joinClassNameHelper(
                    'fs-20 fw-400 text-center text-neutral-300 mb-0',
                    className,
                )}>
                {text}{' '}
                {isLoading ? (
                    <div
                        className="spinner-border tbl-spinner-load"
                        role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                ) : null}
            </h4>
        </td>
    </tr>
)

const TableThemeLogic: FC<TableThemeLogicProps> = ({
    ths = [],
    tds = [],
    isLoading = false,
    className = '',
    classNameBgHead = 'tbl-head-bg-neutral-500',
    isHover = true,
    children,
    isNoWrap = false,
    isWrapHeader = false,
    isSelected = false,
    selectedId = '',
    id = '',
    classNameNotAvailable = '',
    titleRow,
}) => {
    const thsLength = ths.length
    const classTblHover = isHover && (!isEmpty(tds) || !isEmpty(children))

    return (
        <>
            <table
                id={id}
                className={joinClassNameHelper(
                    'table table-custom-dashed',
                    className,
                    classNameBgHead,
                    {
                        'table-hover': classTblHover,
                    },
                )}>
                <thead>
                    <tr
                        className={isWrapHeader ? 'wp-tr-nowrap' : ''}
                        title={titleRow}>
                        {ths.map((th, idx) => {
                            const content: ReactNode = isObject(th)
                                ? th.content
                                : th
                            const className = isObject(th)
                                ? th.className || ''
                                : ''
                            const attribute =
                                isObject(th) && isObject(th.attribute)
                                    ? th.attribute
                                    : {}

                            return !isNull(content) ? (
                                <th
                                    className={className}
                                    key={idx}
                                    {...attribute}>
                                    {content}
                                </th>
                            ) : null
                        })}
                    </tr>
                </thead>

                <tbody>
                    {isLoading ? (
                        <TrTextLoad colSpan={thsLength} />
                    ) : !isEmpty(children) ? (
                        children
                    ) : tds?.length && !isEmpty(tds) ? (
                        tds.map((dataTd, indexTd) => {
                            const conditionSelected =
                                isSelected && indexTd === selectedId

                            return (
                                <tr
                                    key={indexTd}
                                    className={joinClassNameHelper(
                                        {
                                            'wp-tr-nowrap': isNoWrap,
                                        },
                                        {
                                            'table-active': conditionSelected,
                                        },
                                    )}>
                                    {dataTd.map((cell, index) => {
                                        const isData = _isTableData(cell)
                                        const content = isData
                                            ? cell.content
                                            : cell
                                        const className = isData
                                            ? cell.className || ''
                                            : ''
                                        const attribute =
                                            isData && isObject(cell.attribute)
                                                ? cell.attribute
                                                : {}

                                        return (
                                            <td
                                                className={className}
                                                key={index}
                                                {...attribute}>
                                                {content}
                                            </td>
                                        )
                                    })}
                                </tr>
                            )
                        })
                    ) : (
                        <TrTextLoad
                            isLoading={false}
                            text="Not Available"
                            className={classNameNotAvailable}
                            colSpan={thsLength}
                        />
                    )}
                </tbody>
            </table>
        </>
    )
}

export default TableThemeLogic
