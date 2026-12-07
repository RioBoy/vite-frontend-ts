import { FC } from 'react'
import { isBoolean } from 'lodash'
import { TickCircle, CloseCircle } from 'iconsax-react'
import Card from '@/component/card/Card'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import IconBase from './IconBase'
import {
    BadgeRequiredProps,
    ContentTitleProps,
    LoadingProps,
    NotAvailableInTableProps,
    NotAvailableProps,
    NotAvailableWithLinkProps,
    TextIconLoadingProps,
    TextInTableProps,
    TextRequiredProps,
    TextTrueOrFalseProps,
    TextWithLabelProps,
    TitleOfTabProps,
} from './type/general.type'

export const NotAvailable: FC<NotAvailableProps> = ({
    text = 'Not Available',
    className = '',
    classNameContent = '',
    isCard = false,
    isUseDefaultMargin = true,
}) => {
    const UIMessage = () => (
        <h5
            className={joinClassNameHelper(
                'fw-400 text-neutral-300',
                classNameContent,
                {
                    'my-4': isUseDefaultMargin,
                },
            )}>
            {text}
        </h5>
    )

    return (
        <div className={joinClassNameHelper('row', className)}>
            <div className="md:col-12 text-center">
                {isCard ? (
                    <Card>
                        <UIMessage />
                    </Card>
                ) : (
                    <UIMessage />
                )}
            </div>
        </div>
    )
}

export const Loading: FC<LoadingProps> = ({
    withSpinner = false,
    text = 'Loading',
    isUseDefaultMargin = true,
    ...props
}) => {
    return !withSpinner ? (
        <NotAvailable text="Loading..." {...props} />
    ) : (
        <div className={props.className}>
            <h4
                className={joinClassNameHelper(
                    'fs-20 fw-400 text-center text-neutral-300',
                    props.classNameContent,
                    {
                        'mb-0': isUseDefaultMargin,
                    },
                )}>
                {text}{' '}
                <div className="spinner-border tbl-spinner-load" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </h4>
        </div>
    )
}

export const TitleOfTab: FC<TitleOfTabProps> = ({
    title = '',
    className = '',
}) => <h5 className={joinClassNameHelper('fw-500', className)}>{title}</h5>

export const TextIconLoading: FC<TextIconLoadingProps> = ({
    name,
    isAction,
}) => {
    return isAction ? (
        <>
            <div className="spinner-border spinner-sm" role="status">
                <span className="visually-hidden">Loading...</span>
            </div>{' '}
            {name}
        </>
    ) : (
        name
    )
}

export const ContentTitle: FC<ContentTitleProps> = ({
    className = '',
    id,
    children,
}) => (
    <h2 className={joinClassNameHelper('h3 fw-600', className)} id={id}>
        {children}
    </h2>
)

export const BadgeRequired: FC<BadgeRequiredProps> = ({ className = '' }) => (
    <span className={joinClassNameHelper('badge badge-required', className)}>
        Required
    </span>
)

export const NotAvailableWithLink: FC<NotAvailableWithLinkProps> = ({
    action = {
        handleAdd: () => {},
    },
    classNameBtn = 'btn-solid theme-primary',
    isAdd = true,
}) => (
    <div className="w-100 text-center py-4">
        <h5 className="text-neutral200 fw-400 mb-1">Not Available</h5>
        <p className="text-neutral-400 fw-300 mb-4">Please create new</p>

        {isAdd ? (
            <button
                type="button"
                className={joinClassNameHelper('btn btn-sm', classNameBtn)}
                onClick={action.handleAdd}>
                Add New
            </button>
        ) : null}
    </div>
)

export const TextInTable: FC<TextInTableProps> = ({
    colSpan,
    classNameTd = '',
    classNameText = '',
    text = 'Loading..',
}) => (
    <tr>
        <td colSpan={colSpan} className={classNameTd}>
            <h5
                className={joinClassNameHelper(
                    'fw-400 text-center text-neutral-200 pt-2',
                    classNameText,
                )}>
                {text}
            </h5>
        </td>
    </tr>
)

export const NotAvailableInTable: FC<NotAvailableInTableProps> = ({
    colSpan,
}) => <TextInTable colSpan={colSpan} text="Not Available" />

export const TextRequired: FC<TextRequiredProps> = ({
    title = '',
    className = '',
    isRequired = true,
}) => (
    <p className={className}>
        {title}
        {isRequired ? <span className="text-danger-200">*</span> : null}
    </p>
)

export const TextTrueOrFalse: FC<TextTrueOrFalseProps> = ({
    value = false,
    isWithIcon = true,
    isWithText = true,
    iconSize = 20,
    className = '',
    classNameIcon = '',
    textTrue = 'Yes',
    textFalse = 'No',
}) => {
    return isBoolean(value) ? (
        <span
            className={joinClassNameHelper(
                'd-flex align-items-center gap-2',
                className,
            )}>
            {isWithIcon ? (
                <>
                    {value ? (
                        <IconBase
                            icon={TickCircle}
                            variant="Bold"
                            size={iconSize}
                            className={joinClassNameHelper(
                                'color-status-green-600',
                                classNameIcon,
                            )}
                        />
                    ) : (
                        <IconBase
                            icon={CloseCircle}
                            variant="Bold"
                            size={iconSize}
                            className={joinClassNameHelper(
                                'color-status-red-500',
                                classNameIcon,
                            )}
                        />
                    )}
                </>
            ) : null}
            {isWithText ? (value ? textTrue : textFalse) : null}
        </span>
    ) : (
        '-'
    )
}

export const TextWithLabel: FC<TextWithLabelProps> = ({
    label = '',
    text = '',
    classNameWrapper = '',
    classNameLabel = '',
    classNameText = '',
    styleWrapper = {},
}) => {
    return (
        <div className={classNameWrapper} style={styleWrapper}>
            <label
                className={joinClassNameHelper(
                    'text-neutral-300 fs-12 mb-1',
                    classNameLabel,
                )}>
                {label}
            </label>

            <div className={joinClassNameHelper('fs-16 m-0', classNameText)}>
                {text}
            </div>
        </div>
    )
}
