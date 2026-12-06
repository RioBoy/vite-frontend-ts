import { FC } from 'react'
import { isEmpty } from 'lodash'
import { Edit, User } from 'react-feather'
import ButtonWithActionCopyLogic from '@/common/misc/ButtonWithActionCopy.logic'
import TableThemeLogic from '@/common/table/TableTheme.logic'
import CardNotes from '@/component/card/CardNotes'
import { AvatarInTable } from '@/component/general/Avatar'
import { BadgeStatusGeneral } from '@/component/general/Badge'
import { BtnCircleEdit, BtnCircleRemove } from '@/component/general/Button'
import {
    TblLineFirst,
    TblLineSecond,
    TblPointData,
} from '@/component/general/TablePartial'
import {
    combinePhoneNumber,
    IS_CONVERTED_LEAD,
    leadStatusProbability,
    leadStatusStyle,
} from '@/config/test.config'
import { LINK_REDIRECT_CUSTOMER } from '@/config/env.config'
import { convertDateWithTimeISO8601 } from '@/helper/actionFormatDate.helper'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import { LeadResponseType, TestTableDataProps } from '../type/test.type'

const TestTableData: FC<TestTableDataProps> = ({
    list = [],
    isLoading = false,
}) => {
    return (
        <div className="row overflow-y position-relative">
            <div className="col-md-12">
                <TableThemeLogic
                    className="tbl-last-no-border"
                    ths={[
                        '# Lead',
                        'Primary Contact & Other Info',
                        { content: 'Main Info', className: 'w-20' },
                        'Source Info',
                        'Assigned To',
                        '',
                    ]}
                    isLoading={isLoading}
                    isWrapHeader>
                    {list.map((vm: LeadResponseType, index) => {
                        return (
                            <tr key={index} title="Preview Detail">
                                <td>
                                    <div className="d-flex align-items-center gap-2">
                                        <p className="fw-500 text-neutral-100 mb-1">
                                            {vm.fullName || '-'}
                                        </p>

                                        {vm.isDuplicate ? (
                                            <BadgeStatusGeneral
                                                value="Duplicate"
                                                className="bg-status-red-400"
                                            />
                                        ) : null}

                                        <ButtonWithActionCopyLogic data={vm} />
                                    </div>

                                    <p className="text-neutral-300 mb-0 max-w-300px">
                                        {vm.address || '-'}
                                    </p>

                                    <p className="fw-500 text-primary my-2">
                                        {vm.number ? `#${vm.number}` : '-'}
                                    </p>

                                    <p className="text-neutral-400 fs-12 mb-2">
                                        Branch Office:
                                        <span className="text-neutral-200 fw-500 d-block mt-0">
                                            {vm.companyOffice?.name || '-'}
                                        </span>
                                    </p>

                                    <p className="text-neutral-400 fs-12 mb-1">
                                        Created By:
                                    </p>

                                    <AvatarInTable
                                        {...(vm.createdByName
                                            ? {
                                                  title: vm.createdByName,
                                              }
                                            : {})}
                                        subTitle={
                                            vm.createdAt
                                                ? convertDateWithTimeISO8601(
                                                      vm.createdAt,
                                                  )
                                                : '-'
                                        }
                                        isSmall
                                    />
                                </td>

                                <td>
                                    <TblLineFirst value={vm.email || '-'} />

                                    <TblLineSecond
                                        value={
                                            combinePhoneNumber(
                                                vm.phoneNumber,
                                                vm.phoneCode,
                                            ) || ''
                                        }
                                    />

                                    <TblPointData
                                        title="General Notes:"
                                        isTextSmall={false}>
                                        <CardNotes
                                            value={vm.generalNotes || '-'}
                                        />
                                    </TblPointData>
                                </td>

                                <td>
                                    {IS_CONVERTED_LEAD(
                                        vm.leadProbability?.name,
                                    ) ? (
                                        <div className="mb-3">
                                            <p className="mb-1">
                                                <span className="text-neutral-400 mb-0 d-block">
                                                    Service Location:
                                                </span>
                                            </p>

                                            {!isEmpty(vm.serviceLocation) ? (
                                                <a
                                                    className="fs-14 mt-1 mb-2 d-block text-underline"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    href={
                                                        LINK_REDIRECT_CUSTOMER +
                                                        vm.serviceLocation
                                                            ?.customerUUID
                                                    }>
                                                    {
                                                        vm.serviceLocation
                                                            ?.locationId
                                                    }
                                                </a>
                                            ) : (
                                                '-'
                                            )}
                                        </div>
                                    ) : null}

                                    <div className="mb-3">
                                        <span className="text-neutral-400 d-block">
                                            Probability:
                                        </span>
                                        {!isEmpty(vm.leadProbability) ? (
                                            <>
                                                <span
                                                    className={joinClassNameHelper(
                                                        'badge rounded-pill',
                                                        leadStatusProbability[
                                                            vm.leadProbability
                                                                ?.labelColor
                                                        ]?.statusStyle,
                                                        'fs-12 my-2',
                                                    )}>
                                                    {vm.leadProbability?.name}
                                                </span>

                                                {!IS_CONVERTED_LEAD(
                                                    vm.leadProbability?.name,
                                                ) ? (
                                                    <a
                                                        role="button"
                                                        onClick={() => {}}
                                                        className="fs-18 hover-opacity-50"
                                                        title="Edit">
                                                        <Edit
                                                            className="text-neutral-100 cursor-pointer ms-2"
                                                            size={18}
                                                        />
                                                    </a>
                                                ) : null}

                                                <TblPointData
                                                    title="Probability Notes:"
                                                    isTextSmall={false}
                                                    isUseDefaultMargin={false}>
                                                    <CardNotes
                                                        value={
                                                            vm.leadProbabilityHistoryNotes ||
                                                            '-'
                                                        }
                                                    />
                                                </TblPointData>
                                            </>
                                        ) : (
                                            <a
                                                role="button"
                                                onClick={() => {}}
                                                className="fs-18 hover-opacity-50"
                                                title="Edit">
                                                <Edit
                                                    className="text-neutral-100 cursor-pointer ms-2"
                                                    size={18}
                                                />
                                            </a>
                                        )}
                                    </div>

                                    <div className="mb-0">
                                        <span className="text-neutral-400 d-block">
                                            Status:
                                        </span>
                                        {!isEmpty(vm.leadStatus) ? (
                                            <>
                                                <span
                                                    className={joinClassNameHelper(
                                                        'badge rounded-pill',
                                                        leadStatusStyle[
                                                            vm.leadStatus
                                                                ?.labelColor
                                                        ]?.statusStyle,
                                                        'fs-12 my-2',
                                                    )}>
                                                    {vm.leadStatus?.name}
                                                </span>

                                                {!IS_CONVERTED_LEAD(
                                                    vm.leadProbability?.name,
                                                ) ? (
                                                    <a
                                                        role="button"
                                                        onClick={() => {}}
                                                        className="fs-18 hover-opacity-50"
                                                        title="Edit">
                                                        <Edit
                                                            className="text-neutral-100 cursor-pointer ms-2"
                                                            size={18}
                                                        />
                                                    </a>
                                                ) : null}

                                                <TblPointData
                                                    title="Status Notes:"
                                                    isTextSmall={false}
                                                    isUseDefaultMargin={false}>
                                                    <CardNotes
                                                        value={
                                                            vm.leadStatusHistoryNotes ||
                                                            '-'
                                                        }
                                                    />
                                                </TblPointData>
                                            </>
                                        ) : (
                                            <a
                                                role="button"
                                                title="Edit"
                                                onClick={() => {}}
                                                className="fs-18 hover-opacity-50">
                                                <Edit
                                                    className="text-neutral-100 cursor-pointer ms-2"
                                                    size={18}
                                                />
                                            </a>
                                        )}
                                    </div>
                                </td>

                                <td className="">
                                    <p className="text-neutral-400 mb-2 fs-14">
                                        Type:
                                        <span className="text-neutral-200 fw-500 d-block mt-1">
                                            {vm.leadType?.name || '-'}
                                        </span>
                                    </p>
                                    <p className="text-neutral-400 mb-2 fs-14">
                                        Channel:
                                        <span className="text-neutral-200 fw-500 d-block mt-1">
                                            {vm.leadChannel?.name || '-'}
                                        </span>
                                    </p>
                                    <p className="text-neutral-400 mb-2 fs-14">
                                        Media:
                                        <span className="text-neutral-200 fw-500 d-block mt-1">
                                            {vm.leadMedia?.name || '-'}
                                        </span>
                                    </p>
                                    <p className="text-neutral-400 mb-0 fs-14">
                                        Source:
                                        {!isEmpty(vm.leadSource) ? (
                                            <span className="text-neutral-200 fw-500 d-block mt-1">
                                                {vm.leadSource?.name || '-'}
                                            </span>
                                        ) : (
                                            <span className="text-neutral-100 d-block">
                                                -
                                            </span>
                                        )}
                                    </p>
                                </td>

                                <td className="table-col-width-250">
                                    {IS_CONVERTED_LEAD(
                                        vm.leadProbability?.name,
                                    ) ? (
                                        <>
                                            <TblLineFirst
                                                value={
                                                    vm.salesRepresentative
                                                        ?.name || '-'
                                                }
                                            />
                                        </>
                                    ) : (
                                        <>
                                            {isEmpty(
                                                vm.salesRepresentative?.name,
                                            ) ? (
                                                <p
                                                    className="fs-12 text-neutral-100 text-uppercase cursor-pointer"
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                    }}>
                                                    <User
                                                        className="me-2"
                                                        size={18}
                                                    />
                                                    <span className="text-netral-200 text-decoration-underline">
                                                        Add Assignee
                                                    </span>
                                                </p>
                                            ) : (
                                                <p className="mb-0 d-flex align-items-center">
                                                    <TblLineFirst
                                                        value={
                                                            vm
                                                                .salesRepresentative
                                                                ?.name || '-'
                                                        }
                                                    />

                                                    <Edit
                                                        className="text-neutral-100 cursor-pointer ms-3"
                                                        size={18}
                                                        onClick={(e) => {
                                                            e.stopPropagation()
                                                        }}
                                                    />
                                                </p>
                                            )}
                                        </>
                                    )}
                                </td>
                                <td className="table-col-width-80">
                                    {!IS_CONVERTED_LEAD(
                                        vm.leadProbability?.name,
                                    ) ? (
                                        <div className="d-flex justify-content-center align-items-center gap-2">
                                            <BtnCircleRemove
                                                title="Delete data"
                                                actions={{
                                                    remove: () => {},
                                                }}
                                            />

                                            <BtnCircleEdit
                                                title="Edit data"
                                                actions={{
                                                    click: () => {},
                                                }}
                                            />
                                        </div>
                                    ) : null}
                                </td>
                            </tr>
                        )
                    })}
                </TableThemeLogic>
            </div>
        </div>
    )
}

export default TestTableData
