import { FC, useId } from 'react'
import { ArrowDown2 } from 'iconsax-react'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import IconBase from './IconBase'
import { AccordionItemProps, AccordionWrapperProps } from './type/general.type'

export const AccordionWrapper: FC<AccordionWrapperProps> = ({
    id = '',
    className,
    children,
}) => {
    const uniqueId = useId()
    const idWrapper = id || 'accordionExample' + uniqueId

    return (
        <div
            className={joinClassNameHelper('accordion', className)}
            id={idWrapper}>
            {children}
        </div>
    )
}

export const AccordionItem: FC<AccordionItemProps> = ({
    idItem = '',
    idParent, // Add parent id to ensure only one accordion is open at a time. Parent id is the id of the accordion wrapper
    title = 'Accordion Item',
    classNameTitle,
    customTitle,
    classNameBody,
    icon,
    show = false,
    className,
    children,
}) => {
    const uniqueId = useId()
    const idCollapse = idItem || 'collapseAccordionExample' + uniqueId

    return (
        <div
            className={joinClassNameHelper(
                'accordion-item border border-neutral-400',
                className,
            )}>
            <div
                className={joinClassNameHelper(
                    'row justify-content-between align-items-center cursor-pointer',
                    classNameTitle,
                )}
                data-bs-toggle="collapse"
                data-bs-target={`#${idCollapse}`}>
                <div className="md:col">
                    {customTitle ? (
                        customTitle
                    ) : (
                        <p className="fs-16 text-blue-300 m-0">{title}</p>
                    )}
                </div>

                <div className="md:col-auto">
                    {icon ? (
                        icon
                    ) : (
                        <IconBase
                            icon={ArrowDown2}
                            className="text-neutral-300"
                        />
                    )}
                </div>
            </div>

            <div
                id={idCollapse}
                data-bs-parent={idParent && `#${idParent}`}
                className={joinClassNameHelper('collapse', { show })}>
                <div
                    className={joinClassNameHelper(
                        'accordion-body',
                        classNameBody,
                    )}>
                    {children}
                </div>
            </div>
        </div>
    )
}
