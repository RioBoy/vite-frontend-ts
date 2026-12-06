import { useEffect, useState } from 'react'
import { storageLinkHeaders } from '@/config/storage.config'
import { actionRemoveBaseApiStorageUrlHelper } from '@/helper/actionRemoveBaseApiUrl.helper'
import {
    FILE_TYPE_IMAGE,
    FILE_TYPE_OTHER,
    FILE_TYPE_PDF,
    isBlobImage,
    isBlobPDF,
} from '@/config/storage.config'
import { getStorageLink } from '@/service/api/storage/storage.api'

export const useGetFileStorage = (
    url: string = '',
    config = { isInitialFetch: true },
) => {
    const _config = {
        isInitialFetch: true,
        ...config,
    }

    const _parseUrl = actionRemoveBaseApiStorageUrlHelper(url)
    const [isLoading, setIsLoading] = useState(false)
    const [fileUrl, setFileUrl] = useState(null)
    const [fileOriginalUrl, setFileOriginalUrl] = useState(null)
    const [fileType, setFileType] = useState(null)
    const [fileBlob, setFileBlob] = useState(null)
    const [fileOriginalBlob, setFileOriginalBlob] = useState(null)

    const _handleGetFile = async (isFirstFetch = false, isOriginal = false) => {
        setIsLoading(true)

        return await getStorageLink(
            _parseUrl,
            storageLinkHeaders(isOriginal ? 1 : 0),
        )
            .then(async (res) => {
                const statusCode = res?.status
                const blobData = res?.data

                if (statusCode === 200 && blobData) {
                    const blobUrl = URL.createObjectURL(blobData)

                    if (isFirstFetch) {
                        const isImage = await isBlobImage(blobData)
                        const isPDF = await isBlobPDF(blobData)

                        setFileType(
                            isImage
                                ? FILE_TYPE_IMAGE
                                : isPDF
                                ? FILE_TYPE_PDF
                                : FILE_TYPE_OTHER,
                        )
                    }

                    if (isOriginal) {
                        setFileOriginalUrl(blobUrl)
                        setFileOriginalBlob(blobData)
                    } else {
                        setFileBlob(blobData)
                        setFileUrl(blobUrl)
                    }
                }
            })
            .finally(() => setIsLoading(false))
    }

    const _handleGetOriginalFile = () => {
        if (fileOriginalUrl) return null

        _handleGetFile(false, true)
    }

    useEffect(() => {
        if (_config.isInitialFetch) {
            _handleGetFile(true, false)
        }
    }, [])

    return {
        __isLoading: isLoading,
        __fileUrl: fileUrl,
        __fileOriginalUrl: fileOriginalUrl,
        __fileBlob: fileBlob,
        __fileOriginalBlob: fileOriginalBlob,
        __fileType: fileType,
        __isFileTypeImage: fileType === FILE_TYPE_IMAGE,
        __isFileTypePDF: fileType === FILE_TYPE_PDF,
        __isFileTypeOther: fileType === FILE_TYPE_OTHER,
        __handleGetFile: _handleGetFile,
        __handleGetOriginalFile: _handleGetOriginalFile,
        __handleForceGetOriginalFile: () => _handleGetFile(false, true),
    }
}
