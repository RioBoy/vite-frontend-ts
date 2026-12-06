import { FC } from 'react'
import { ArrowDown2 } from 'iconsax-react'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import IconBase from './IconBase'
import { AccordionItemProps, AccordionWrapperProps } from './type/general.type'

export const AccordionWrapper: FC<AccordionWrapperProps> = ({
    id = 'accordionExample' + Math.random().toString(36),
    className,
    children,
}) => {
    return (
        <div className={joinClassNameHelper('accordion', className)} id={id}>
            {children}
        </div>
    )
}

export const AccordionItem: FC<AccordionItemProps> = ({
    idItem = 'collapseAccordionExample' + Math.random().toString(36),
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
                data-bs-target={`#${idItem}`}>
                <div className="col-md">
                    {customTitle ? (
                        customTitle
                    ) : (
                        <p className="fs-16 text-blue-300 m-0">{title}</p>
                    )}
                </div>

                <div className="col-md-auto">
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
                id={idItem}
                data-bs-parent={idParent && `#${idParent}`}
                className={joinClassNameHelper(
                    'accordion-collapse collapse',
                    `${show && 'show'}`,
                )}>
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
