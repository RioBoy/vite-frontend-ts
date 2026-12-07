import { FC } from 'react'
import { Edit } from 'react-feather'
import { Printer, Send2, Trash, Eye, CloseCircle, Slash } from 'iconsax-react'
import LoadingSpinner from '@/component/loading/LoadingSpinner'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import IconBase from './IconBase'
import { BtnTooltipProps, PropsBtnBase } from './type/general.type'

// Bootstrap 6: `.btn` (bentuk) + `.btn-<solid|outline|subtle|text>` + `.theme-<warna>`.
export const BtnBase: FC<PropsBtnBase> = ({
    type,
    className,
    isDisabled,
    isLoading,
    handle,
    children,
    ...rest
}) => (
    <button
        type={type}
        className={joinClassNameHelper('btn', className)}
        disabled={isDisabled}
        onClick={handle}
        {...rest}>
        {children}
        {isLoading ? (
            <>
                {' '}
                <LoadingSpinner />
            </>
        ) : null}
    </button>
)

export const BtnTooltip: FC<BtnTooltipProps> = ({
    id = '',
    title = '',
    placement = '',
    className = '',
    actions = {
        click: () => {},
    },
    children,
    ...rest
}) => {
    return (
        <BtnBase
            id={id}
            type="button"
            className={className}
            handle={actions.click}
            data-bs-toggle="tooltip"
            data-bs-placement={placement}
            data-bs-title={title}
            {...rest}>
            {children}
        </BtnBase>
    )
}

export const BtnPrimary: FC<PropsBtnBase> = ({
    type = 'button',
    className = '',
    isDisabled,
    isLoading,
    handle,
    children,
    isOutline,
    ...rest
}) => {
    const configBtnClass: string = isOutline
        ? 'btn-outline theme-primary'
        : 'btn-solid theme-primary'

    return (
        <BtnBase
            type={type}
            className={joinClassNameHelper(configBtnClass, className)}
            isDisabled={isDisabled}
            isLoading={isLoading}
            onClick={handle}
            {...rest}>
            {children}
        </BtnBase>
    )
}

export const BtnInfo: FC<PropsBtnBase> = ({
    type = 'button',
    className = '',
    isDisabled,
    isLoading,
    handle,
    children,
    isOutline,
    ...rest
}) => {
    const configBtnClass: string = isOutline
        ? 'btn-outline theme-secondary'
        : 'btn-solid theme-secondary'
    return (
        <BtnBase
            type={type}
            className={joinClassNameHelper(configBtnClass, className)}
            isDisabled={isDisabled}
            isLoading={isLoading}
            onClick={handle}
            {...rest}>
            {children}
        </BtnBase>
    )
}

export const BtnDanger: FC<PropsBtnBase> = ({
    type = 'button',
    className = '',
    isDisabled,
    isLoading,
    handle,
    children,
    isOutline,
    ...rest
}) => {
    const configBtnClass: string = isOutline
        ? 'btn-outline theme-danger'
        : 'btn-solid theme-danger'
    return (
        <BtnBase
            type={type}
            className={joinClassNameHelper(configBtnClass, className)}
            isDisabled={isDisabled}
            isLoading={isLoading}
            onClick={handle}
            {...rest}>
            {children}
        </BtnBase>
    )
}

export const BtnCircleRemove: FC<PropsBtnBase> = ({
    actions = { remove: () => {} },
    className = '',
    ...rest
}) => (
    <BtnBase
        onClick={actions.remove}
        className={joinClassNameHelper(
            'btn-subtle theme-danger btn-sm mt-0 btn-circle-icon',
            className,
        )}
        type="button"
        {...rest}>
        <IconBase icon={Trash} variant="Bold" size="16" />
    </BtnBase>
)

export const BtnCircleEdit: FC<PropsBtnBase> = ({
    actions = { edit: () => {} },
    className = '',
    ...rest
}) => (
    <BtnBase
        onClick={actions.edit}
        className={joinClassNameHelper(
            'btn-solid theme-secondary btn-sm mt-0 btn-circle-icon',
            className,
        )}
        type="button"
        {...rest}>
        <Edit size={16} strokeWidth={2.4} />
    </BtnBase>
)

export const BtnCirclePrint: FC<PropsBtnBase> = ({
    actions = { click: () => {} },
    className = '',
    ...rest
}) => (
    <BtnBase
        onClick={actions.click}
        className={joinClassNameHelper(
            'btn-solid theme-secondary btn-sm mt-0 btn-circle-icon',
            className,
        )}
        type="button"
        {...rest}>
        <IconBase icon={Printer} variant="Bold" size="16" />
    </BtnBase>
)

export const BtnCircleSend: FC<PropsBtnBase> = ({
    actions = { click: () => {} },
    className = '',
    ...rest
}) => (
    <BtnBase
        onClick={actions.click}
        className={joinClassNameHelper(
            'btn-solid theme-secondary btn-sm mt-0 btn-circle-icon',
            className,
        )}
        type="button"
        {...rest}>
        <IconBase icon={Send2} variant="Bold" size="16" />
    </BtnBase>
)

export const BtnCircleDetail: FC<PropsBtnBase> = ({
    actions = { click: () => {} },
    className = '',
    ...rest
}) => (
    <BtnBase
        onClick={actions.click}
        className={joinClassNameHelper(
            'btn-solid theme-secondary btn-sm mt-0 btn-circle-icon',
            className,
        )}
        type="button"
        {...rest}>
        <IconBase icon={Eye} variant="Outline" size="16" />
    </BtnBase>
)

export const BtnCircleVoid: FC<PropsBtnBase> = ({
    actions = { click: () => {} },
    className = '',
    ...rest
}) => (
    <BtnBase
        onClick={actions.click}
        className={joinClassNameHelper(
            'btn-subtle theme-danger btn-sm mt-0 btn-circle-icon',
            className,
        )}
        type="button"
        {...rest}>
        <IconBase icon={Slash} variant="Outline" size="16" />
    </BtnBase>
)

export const BtnCircleCancel: FC<PropsBtnBase> = ({
    actions = { click: () => {} },
    className = '',
    ...rest
}) => (
    <BtnBase
        onClick={actions.click}
        className={joinClassNameHelper(
            'btn-subtle theme-danger btn-sm mt-0 btn-circle-icon',
            className,
        )}
        type="button"
        {...rest}>
        <IconBase icon={CloseCircle} variant="Outline" size="16" />
    </BtnBase>
)
