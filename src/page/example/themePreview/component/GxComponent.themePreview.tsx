import { ChangeEvent, useState } from 'react'
import { cloneDeep } from 'lodash'
import { Link } from 'react-router'
import Card from '@/component/card/Card'
import CardNavTab from '@/component/card/CardNavTab'
import FormCheckbox from '@/component/form/FormCheckbox'
import FormRadioButton from '@/component/form/FormRadioButton'
import { AccordionItem, AccordionWrapper } from '@/component/general/Accordion'
import {
    BtnCircleDetail,
    BtnCircleEdit,
    BtnCirclePrint,
    BtnCircleRemove,
    BtnCircleSend,
    BtnDanger,
    BtnInfo,
    BtnPrimary,
} from '@/component/general/Button'
import { DropdownBtnPrimary } from '@/component/general/Dropdown'
import {
    MDExampleThemePreviewConfirm,
    MDExampleThemePreviewMiddle,
} from '@/config/modal.config'
import { objectTab, objectTabContent } from '@/config/objectNavTab.config'
import { OCExampleThemePreviewGeneral } from '@/config/offCanvas.config'
import { WrapFormContext } from '@/context/Form.context'
import actionModal from '@/helper/base/actionModal.helper'
import actionOffCanvas from '@/helper/actionOffCanvas.helper'
import { gxFormParam } from '../param/themePreview.param'
import GxDialogThemePreview from './GxDialog.themePreview'
import { GxFormThemePreviewType } from '../type/themePreview.type'

// Komponen project (component/) hasil migrasi Bootstrap 6.
const GxComponentThemePreview = () => {
    const [form, setForm] = useState<GxFormThemePreviewType>(
        cloneDeep(gxFormParam),
    )

    const _handleOpenMiddle = () => {
        actionModal(MDExampleThemePreviewMiddle)
    }

    const _handleOpenConfirm = () => {
        actionModal(MDExampleThemePreviewConfirm)
    }

    const _handleOpenDrawer = () => {
        actionOffCanvas(OCExampleThemePreviewGeneral)
    }

    const _handleCheck = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, checked } = e.target
        setForm((prev) => ({ ...prev, [name]: checked }))
    }

    const _handleRadio = (_name: string, value: string) => {
        setForm((prev) => ({ ...prev, radio: value }))
    }

    return (
        <Card title="Komponen GX (component/)" className="mb-4">
            <p className="fw-500 mb-2">Button</p>
            <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                <BtnPrimary>BtnPrimary</BtnPrimary>
                <BtnPrimary isOutline>BtnPrimary outline</BtnPrimary>
                <BtnInfo>BtnInfo</BtnInfo>
                <BtnInfo isOutline>BtnInfo outline</BtnInfo>
                <BtnDanger>BtnDanger</BtnDanger>
                <BtnDanger isOutline>BtnDanger outline</BtnDanger>
                <BtnPrimary isLoading>Loading</BtnPrimary>
                <BtnPrimary isDisabled>Disabled</BtnPrimary>
            </div>
            <div className="d-flex flex-wrap align-items-center gap-2 mb-4">
                <BtnCircleEdit />
                <BtnCircleDetail />
                <BtnCirclePrint />
                <BtnCircleSend />
                <BtnCircleRemove />
                <DropdownBtnPrimary title="DropdownBtnPrimary" isOutline>
                    <Link className="menu-item" to="#" role="button">
                        Ubah
                    </Link>
                    <Link className="menu-item" to="#" role="button">
                        Hapus
                    </Link>
                </DropdownBtnPrimary>
            </div>

            <p className="fw-500 mb-2">Dialog & drawer</p>
            <div className="d-flex flex-wrap gap-2 mb-4">
                <BtnPrimary handle={_handleOpenMiddle}>ModalMiddle</BtnPrimary>
                <BtnDanger isOutline handle={_handleOpenConfirm}>
                    ModalConfirm
                </BtnDanger>
                <BtnInfo handle={_handleOpenDrawer}>OffCanvasGeneral</BtnInfo>
            </div>

            <p className="fw-500 mb-2">Checkbox & radio</p>
            <WrapFormContext
                formRequest={{ radio: form.radio }}
                actions={{ change: _handleRadio }}>
                <div className="d-flex flex-wrap align-items-center gap-4 mb-4">
                    <FormCheckbox
                        id="themePreviewCheck"
                        name="isChecked"
                        label="FormCheckbox"
                        defaultChecked={form.isChecked}
                        change={_handleCheck}
                    />
                    <FormCheckbox
                        id="themePreviewCheckCircle"
                        name="isCheckedCircle"
                        label="FormCheckbox isCircle"
                        isCircle
                        defaultChecked={form.isCheckedCircle}
                        change={_handleCheck}
                    />
                    <FormRadioButton
                        name="radio"
                        label="Standalone"
                        defaultValue="standalone"
                    />
                    <FormRadioButton
                        name="radio"
                        label="Micro-frontend"
                        defaultValue="mfe"
                    />
                </div>
            </WrapFormContext>

            <p className="fw-500 mb-2">CardNavTab</p>
            <CardNavTab
                id="themePreviewTab"
                className="mb-4"
                tabs={[
                    objectTab('Ringkasan', 'themePreviewTabSummary'),
                    objectTab('Riwayat', 'themePreviewTabHistory', 3),
                ]}
                tabContents={[
                    objectTabContent(
                        '',
                        <p className="mb-0">Isi tab Ringkasan.</p>,
                    ),
                    objectTabContent(
                        '',
                        <p className="mb-0">Isi tab Riwayat.</p>,
                    ),
                ]}
            />

            <p className="fw-500 mb-2">Accordion (collapse)</p>
            <AccordionWrapper id="themePreviewAccordion">
                <AccordionItem
                    idItem="themePreviewAccordionOne"
                    idParent="themePreviewAccordion"
                    title="Item pertama"
                    classNameTitle="mx-0 py-2"
                    show>
                    Isi item pertama.
                </AccordionItem>
                <AccordionItem
                    idItem="themePreviewAccordionTwo"
                    idParent="themePreviewAccordion"
                    title="Item kedua"
                    classNameTitle="mx-0 py-2">
                    Isi item kedua.
                </AccordionItem>
            </AccordionWrapper>

            <GxDialogThemePreview />
        </Card>
    )
}

export default GxComponentThemePreview
