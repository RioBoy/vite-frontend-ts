import { BtnTooltip } from '@/component/general/Button'
import { TooltipGeneral } from '@/config/tooltip.config'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import { ButtonTooltipWithActionLogicProps } from './type/misc.type'

const ButtonTooltipWithActionLogic = <T,>({
    id = TooltipGeneral,
    title = 'Detail',
    placement = 'top',
    className = '',

    disabled = false,

    dataManual,
    isManual = false,

    isBtnCircle = true,
    isUseDefaultMargin = true,

    actions = {
        click: () => {},
        toggleTooltip: () => {},
    },

    children = null,
}: ButtonTooltipWithActionLogicProps<T>) => {
    return (
        <BtnTooltip
            id={id}
            title={title}
            placement={placement}
            disabled={disabled}
            className={joinClassNameHelper(
                'btn-sm',
                { 'btn-circle-icon': isBtnCircle, 'mt-0': isUseDefaultMargin },
                className,
            )}
            {...(isManual
                ? {
                      onMouseEnter: () => actions.toggleTooltip(id, dataManual),
                      onMouseLeave: () => actions.toggleTooltip(id, null),
                  }
                : {})}
            actions={{
                click: actions.click,
            }}>
            {children}
        </BtnTooltip>
    )
}

export default ButtonTooltipWithActionLogic
