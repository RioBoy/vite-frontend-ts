import { FC, useRef } from 'react'
import ImgGeneralDefault from '@/asset/image/default/general-default.svg'
import { defaultURLAvatarText } from '@/helper/base/generateAvatar.helper'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import HoverZoom from './HoverZoom'
import {
    AvatarCardBoxNoImageProps,
    AvatarInTableProps,
    ConfigAvatarGeneralProps,
    UseCheckErrorLinkReturn,
} from './type/general.type'

const useCheckErrorLink = (
    srcDefault: string = '',
): UseCheckErrorLinkReturn => {
    const imageRef = useRef<HTMLImageElement>(null)

    const _handleCheckError = () => {
        if (imageRef.current) {
            imageRef.current.src = srcDefault || ImgGeneralDefault
        }
    }

    return {
        ref: imageRef,
        _handleCheck: _handleCheckError,
    }
}

// ============================= Config

const handleGeneralPositionCenter = (isCenter: boolean = true): string => {
    return isCenter ? 'align-items-center' : 'align-items-start'
}

const GeneralAvatarBadge: FC<ConfigAvatarGeneralProps> = ({
    badge,
    classNameBadge,
}) => {
    return badge ? (
        <span
            className={joinClassNameHelper(
                'badge float-right',
                classNameBadge,
            )}>
            {badge}
        </span>
    ) : null
}

export const AvatarCardCircle: FC<ConfigAvatarGeneralProps> = ({
    content = '',
    isCenter = false,
    isUseDefaultSize = true,
    srcDefault = '',
    classNameImg = '',
    className = '',
    src = '',
    alt = '',
    classNameBadge = '',
    title = '',
    classNameTitle = '',
    badge = '',
    subTitle = '',
}) => {
    const imgCheck = useCheckErrorLink(srcDefault)

    return (
        <div
            className={joinClassNameHelper(
                'd-flex',
                handleGeneralPositionCenter(isCenter),
                className,
            )}>
            <img
                ref={imgCheck.ref}
                onError={imgCheck._handleCheck}
                src={src}
                alt={alt}
                className={joinClassNameHelper('circular me-2', classNameImg, {
                    'avatar-46': isUseDefaultSize,
                })}
            />

            <div className="w-100 overflow-hidden">
                <GeneralAvatarBadge
                    badge={badge}
                    classNameBadge={classNameBadge}
                />

                {content}

                {title ? (
                    <p
                        className={joinClassNameHelper(
                            'mt-0 mb-1',
                            classNameTitle,
                        )}>
                        {title}
                    </p>
                ) : null}

                {subTitle ? (
                    <p className="fs-12 text-neutral-300 mb-0">{subTitle}</p>
                ) : null}
            </div>
        </div>
    )
}

export const AvatarCardBox: FC<ConfigAvatarGeneralProps> = ({
    isCenter = true,
    isUseHoverZoom = false,
    className = '',
    src = '',
    alt = '',
    classNameBadge = '',
    classNameImg = '',
    classNameTitle = '',
    classNameHoverZoom = '',
    badge = '',
    content = '',
    title = '',
    subTitle = '',
    actions = {
        click: () => {},
    },
}) => {
    const imgCheck = useCheckErrorLink()

    return (
        <div
            className={joinClassNameHelper(
                'd-flex',
                handleGeneralPositionCenter(isCenter),
                className,
            )}>
            {isUseHoverZoom ? (
                <div className="position-relative me-2" onClick={actions.click}>
                    <HoverZoom className={classNameHoverZoom} />

                    <img
                        ref={imgCheck.ref}
                        onError={imgCheck._handleCheck}
                        src={src}
                        alt={alt}
                        className={joinClassNameHelper(
                            'b-rad-4 avatar-46',
                            classNameImg,
                        )}
                    />
                </div>
            ) : (
                <img
                    ref={imgCheck.ref}
                    onError={imgCheck._handleCheck}
                    src={src}
                    alt={alt}
                    className={joinClassNameHelper(
                        'b-rad-4 me-2 avatar-46',
                        classNameImg,
                    )}
                    onClick={actions.click}
                />
            )}

            <div className="w-100 overflow-hidden">
                <GeneralAvatarBadge
                    badge={badge}
                    classNameBadge={classNameBadge}
                />

                {content}

                {title ? (
                    <p className={joinClassNameHelper('my-0', classNameTitle)}>
                        {title}
                    </p>
                ) : null}

                {subTitle ? (
                    <p className="fs-12 text-neutral-300 mb-0">{subTitle}</p>
                ) : null}
            </div>
        </div>
    )
}

export const AvatarCardBoxNoImage: FC<AvatarCardBoxNoImageProps> = ({
    isCenter,
    className = '',
    badge = '',
    classNameBadge = '',
    content = '',
    title = '',
    subTitle = '',
    classNameTitle = '',
}) => {
    return (
        <div
            className={joinClassNameHelper(
                'd-flex',
                handleGeneralPositionCenter(isCenter),
                className,
            )}>
            <div className="w-100 overflow-hidden">
                <GeneralAvatarBadge
                    badge={badge}
                    classNameBadge={classNameBadge}
                />

                {content}

                {title ? (
                    <p className={joinClassNameHelper('my-0', classNameTitle)}>
                        {title}
                    </p>
                ) : null}

                {subTitle ? (
                    <p className="fs-12 text-neutral-300 mb-0">{subTitle}</p>
                ) : null}
            </div>
        </div>
    )
}

export const AvatarInTable: FC<AvatarInTableProps> = ({
    title = 'By System',
    subTitle = '',
    src = '',
    content = '',
    classNameImg = '',
    classNameTitle = '',
    isSmall = false,
    isUseDefaultTitle = true,
    isUseDefaultTextEllipsis = true,
    ...other
}) => (
    <AvatarCardCircle
        src={src || defaultURLAvatarText(title)}
        classNameImg={joinClassNameHelper(
            classNameImg,
            isSmall ? 'avatar-28' : 'avatar-32',
        )}
        isCenter
        content={
            <>
                <p
                    className={joinClassNameHelper(
                        'text-neutral-100 mb-0',
                        classNameTitle,
                        {
                            'fs-13': isSmall,
                            'text-ellipsis-line-1': isUseDefaultTextEllipsis,
                        },
                    )}>
                    {isUseDefaultTitle ? title : false}
                </p>
                {content}
                {subTitle ? (
                    <p className={'small text-neutral-400 mb-0 fs-12'}>
                        {subTitle}
                    </p>
                ) : null}
            </>
        }
        isUseDefaultSize={false}
        {...other}
    />
)
