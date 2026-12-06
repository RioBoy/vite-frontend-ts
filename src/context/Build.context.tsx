import { ReactNode, createContext, useContext } from 'react'

type WrapBuildContextType<T> = {
    children: ReactNode
    values: T
}

export const AppContext = createContext<unknown>(null)

export const WrapBuildContext = <T extends object>({
    children,
    values,
}: WrapBuildContextType<T>) => {
    return <AppContext.Provider value={values}>{children}</AppContext.Provider>
}

export const useBuildContext = <T extends object>(): T => {
    const ctx = useContext(AppContext)

    if (!ctx) {
        throw new Error('useBuildContext must be used within WrapBuildContext')
    }

    return ctx as T
}
