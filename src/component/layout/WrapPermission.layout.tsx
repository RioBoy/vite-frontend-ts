import { FC } from 'react'
import { isFunction } from 'lodash'
import { useGlobalPrivateContext } from '@/context/GlobalPrivate.context'
import Page403Layout from './Page403.layout'
import { WrapPermissionLayoutProps } from './type/layout.type'

const WrapPermissionLayout: FC<WrapPermissionLayoutProps> = ({
    children,
    permission = '',
    role = '',
    isOtherCheckBy = '',
}) => {
    const { __permissions, __roles, __isLoadingAccess } =
        useGlobalPrivateContext()

    const checkPermissionOrRole =
        (permission && __permissions[permission]) || (role && __roles[role])

    const otherCheckResult = isFunction(isOtherCheckBy)
        ? isOtherCheckBy({ roles: __roles, permissions: __permissions })
        : isOtherCheckBy

    return (
        <>
            {checkPermissionOrRole || otherCheckResult ? (
                children
            ) : __isLoadingAccess ? null : (
                <Page403Layout />
            )}
        </>
    )
}

export default WrapPermissionLayout
