import { useState } from 'react'
import { cloneDeep } from 'lodash'
import Card from '@/component/card/Card'
import FormInputTimePicker from '@/component/form/FormInputTimePicker'
import InputPhoneNumber from '@/component/form/InputPhoneNumber'
import SelectOption from '@/component/form/SelectOption'
import SelectTreeOption from '@/component/form/SelectTreeOption'
import TextEditor from '@/component/form/TextEditor'
import { WrapFormContext } from '@/context/Form.context'
import {
    selectOptionParam,
    treeOptionParam,
    vendorFormParam,
} from '../param/themePreview.param'
import { VendorFormThemePreviewType } from '../type/themePreview.type'

// Library pihak ketiga dengan override GX (asset/theme/base/_vendor.scss).
// Typeahead tidak ditampilkan karena butuh API; contohnya pencarian di navbar.
const VendorSampleThemePreview = () => {
    const [form, setForm] = useState<VendorFormThemePreviewType>(
        cloneDeep(vendorFormParam),
    )

    const _handleChange = <K extends keyof VendorFormThemePreviewType>(
        key: K,
        value: VendorFormThemePreviewType[K],
    ) => {
        setForm((prev) => ({ ...prev, [key]: value }))
    }

    return (
        <Card title="Library pihak ketiga" className="mb-4">
            {/* Input dikontrol lewat actions.onChange; wrapper tetap wajib */}
            <WrapFormContext>
                <div className="row">
                    <div className="md:col-6">
                        <SelectOption
                            name="previewSingle"
                            label="react-select"
                            value={form.single}
                            options={selectOptionParam}
                            isClearable
                            onChange={(
                                value: VendorFormThemePreviewType['single'],
                            ) => _handleChange('single', value)}
                        />
                    </div>
                    <div className="md:col-6">
                        <SelectOption
                            name="previewMulti"
                            label="react-select (multi)"
                            value={form.multi}
                            options={selectOptionParam}
                            isMulti
                            onChange={(
                                value: VendorFormThemePreviewType['multi'],
                            ) => _handleChange('multi', value)}
                        />
                    </div>
                    <div className="md:col-6">
                        <SelectOption
                            name="previewDisabled"
                            label="react-select (disabled)"
                            value={selectOptionParam[2]}
                            options={selectOptionParam}
                            disabled
                        />
                    </div>
                    <div className="md:col-6">
                        <SelectTreeOption
                            label="antd TreeSelect"
                            dataValues={form.tree}
                            options={treeOptionParam}
                            treeCheckable
                            handleChoose={(value: string[]) =>
                                _handleChange('tree', value)
                            }
                        />
                    </div>
                    <div className="md:col-6">
                        <InputPhoneNumber
                            name="previewPhone"
                            label="react-phone-input-2"
                            value={form.phone}
                            actions={{
                                onChange: (value) =>
                                    _handleChange('phone', String(value)),
                            }}
                        />
                    </div>
                    <div className="md:col-6">
                        <FormInputTimePicker
                            name="previewTime"
                            label="flatpickr (time)"
                            value={form.time}
                            isTimeRange={false}
                            actions={{
                                onChange: (_name, value) =>
                                    _handleChange('time', String(value)),
                            }}
                        />
                    </div>
                    <div className="col-12">
                        <TextEditor
                            label="quill"
                            value={form.editor}
                            onChange={(content) =>
                                _handleChange('editor', content)
                            }
                        />
                    </div>
                </div>
            </WrapFormContext>
        </Card>
    )
}

export default VendorSampleThemePreview
