import { ROUTE_APP } from '@/config/env.config'

const basenameRoute: string = ROUTE_APP || ''

const actionRemoveBaseURLHelper = (path: string): string =>
    path.replace(basenameRoute, '')

export default actionRemoveBaseURLHelper
