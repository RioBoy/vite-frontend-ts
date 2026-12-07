import { FC, useState } from 'react'
import { Trash } from 'iconsax-react'
import { MDGeneralRemove } from '@/config/modal.config'
import actionModal from '@/helper/base/actionModal.helper'
import { isSuccess } from '@/helper/base/condition.helper'
import ModalConfirmRemove from '@/component/modal/ModalConfirmRemove'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import IconBase from '@/component/general/IconBase'
import { ConfirmRemoveListLogicProps } from './type/misc.type'

const defaultDataConfig = {
    urlAPI: () => new Promise<any>(() => {}),
    callBack: () => {},
    emptySelect: () => {},
}

const defaultIcon = <IconBase icon={Trash} variant="Bulk" size="72" />

const ConfirmRemoveListLogic: FC<ConfirmRemoveListLogicProps> = ({
    id = MDGeneralRemove,
    title = 'Are you sure to remove?',
    message = 'The data will be removed from the system forever and you will not be able to retrieve it later.',
    classNameMessage = 'text-center',
    icon = defaultIcon,
    configHandle = defaultDataConfig,
}) => {
    const passConfigHandle = { ...defaultDataConfig, ...configHandle }

    const [isLoading, setIsLoading] = useState(false)

    const _handleCloseModal = () => {
        actionModal(id, true)
        passConfigHandle.emptySelect()
    }

    const _handleRemove = () => {
        setIsLoading(true)

        configHandle
            .urlAPI()
            .then((resData) => {
                setIsLoading(false)

                if (isSuccess(resData)) {
                    passConfigHandle.callBack(resData.result)
                }

                _handleCloseModal()
            })
            .catch((err) => {
                console.log('err', err)
                setIsLoading(false)
            })
    }

    return (
        <ModalConfirmRemove
            id={id}
            title={title}
            isLoading={isLoading}
            handleDelete={_handleRemove}
            closeModal={_handleCloseModal}
            dataIcon={
                <div className="text-danger-200 text-center w-100 mb-3">
                    {icon}
                </div>
            }>
            <div className="px-2 mb-4">
                <p
                    className={joinClassNameHelper(
                        'mb-0 small fs-14 text-danger-200P text-neutral-300',
                        classNameMessage,
                    )}>
                    {message}
                </p>
            </div>
        </ModalConfirmRemove>
    )
}

export default ConfirmRemoveListLogic
