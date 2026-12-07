import { InfoCircle, SearchNormal1, TickCircle } from 'iconsax-react'
import Card from '@/component/card/Card'
import { BtnBase } from '@/component/general/Button'
import IconBase from '@/component/general/IconBase'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import {
    buttonVariantParam,
    tableRowParam,
    themeColorParam,
} from '../param/themePreview.param'

const ComponentSampleThemePreview = () => (
    <>
        <Card title="Tipografi" className="mb-4">
            <h1>Heading 1</h1>
            <h3>Heading 3</h3>
            <h5>Heading 5</h5>
            <h6>Heading 6</h6>
            <p className="leading">Leading 16px, paragraf utama.</p>
            <p>Body 14px, teks standar GX (Inter).</p>
            <p className="caption text-neutral-300">Caption 12px</p>
            <p className="text-underline mb-0">text-underline</p>
        </Card>

        <Card title="Button (.btn-<varian> + .theme-<warna>)" className="mb-4">
            {buttonVariantParam.map((variant) => (
                <div key={variant} className="d-flex flex-wrap gap-2 mb-3">
                    {themeColorParam.map((color) => (
                        <BtnBase
                            key={`${variant}-${color}`}
                            type="button"
                            className={joinClassNameHelper(
                                `btn-${variant}`,
                                `theme-${color}`,
                            )}>
                            {variant} {color}
                        </BtnBase>
                    ))}
                </div>
            ))}
            <div className="d-flex flex-wrap align-items-center gap-2">
                <BtnBase
                    type="button"
                    className="btn-solid theme-primary btn-xs">
                    xs
                </BtnBase>
                <BtnBase
                    type="button"
                    className="btn-solid theme-primary btn-sm">
                    sm
                </BtnBase>
                <BtnBase type="button" className="btn-solid theme-primary">
                    md
                </BtnBase>
                <BtnBase
                    type="button"
                    className="btn-solid theme-primary btn-lg">
                    lg
                </BtnBase>
                <BtnBase
                    type="button"
                    className="btn-solid theme-primary"
                    isDisabled>
                    disabled
                </BtnBase>
            </div>
        </Card>

        <Card title="Badge & Alert" className="mb-4">
            <div className="d-flex flex-wrap gap-2 mb-3">
                {themeColorParam.map((color) => (
                    <span
                        key={color}
                        className={joinClassNameHelper(
                            'badge badge-subtle',
                            `theme-${color}`,
                        )}>
                        {color}
                    </span>
                ))}
            </div>
            <div className="d-flex flex-wrap gap-2 mb-3">
                {themeColorParam.map((color) => (
                    <span
                        key={color}
                        className={joinClassNameHelper(
                            'badge',
                            `theme-${color}`,
                        )}>
                        {color}
                    </span>
                ))}
            </div>
            <div className="alert theme-success alert-custom mb-2">
                <IconBase icon={TickCircle} size="18" />
                Data berhasil disimpan.
            </div>
            <div className="alert theme-info alert-custom mb-0">
                <IconBase icon={InfoCircle} size="18" />
                Data sedang diproses, mohon tunggu.
            </div>
        </Card>

        <Card title="Form" className="mb-4">
            <div className="row">
                <div className="md:col-6">
                    <div className="form-group">
                        <label className="form-label" htmlFor="tp-name">
                            Nama
                        </label>
                        <input
                            id="tp-name"
                            className="form-control"
                            placeholder="Mis. Budi"
                        />
                    </div>
                </div>
                <div className="md:col-6">
                    <div className="form-group fm-input-search">
                        <label className="form-label" htmlFor="tp-search">
                            Cari
                        </label>
                        <div className="position-relative">
                            <span className="fm-place-icon">
                                <IconBase icon={SearchNormal1} />
                            </span>
                            <input
                                id="tp-search"
                                className="form-control"
                                placeholder="Cari data"
                            />
                        </div>
                    </div>
                </div>
                <div className="md:col-6">
                    <div className="form-group">
                        <label className="form-label" htmlFor="tp-select">
                            Pilihan
                        </label>
                        <select id="tp-select" className="form-control">
                            <option>Opsi 1</option>
                            <option>Opsi 2</option>
                        </select>
                    </div>
                </div>
                <div className="md:col-6">
                    <div className="form-group">
                        <label className="form-label" htmlFor="tp-invalid">
                            Input tidak valid
                        </label>
                        <input
                            id="tp-invalid"
                            className="form-control is-invalid"
                            defaultValue="abc"
                        />
                        <div className="invalid-feedback">
                            Format tidak sesuai.
                        </div>
                    </div>
                </div>
                <div className="col-12 d-flex flex-wrap gap-4">
                    <label className="d-flex align-items-center gap-2">
                        <input
                            type="checkbox"
                            className="check"
                            defaultChecked
                        />
                        Checkbox
                    </label>
                    <label className="d-flex align-items-center gap-2">
                        <input
                            type="radio"
                            name="tp-radio"
                            className="radio"
                            defaultChecked
                        />
                        Radio
                    </label>
                    <label className="d-flex align-items-center gap-2">
                        <input type="checkbox" className="switch" />
                        Switch
                    </label>
                </div>
            </div>
        </Card>

        <Card title="Tabel & Pagination" className="mb-4">
            <div className="table-responsive">
                <table className="table table-custom table-hover tbl-last-no-border mb-3">
                    <thead>
                        <tr>
                            <th>Judul</th>
                            <th>Durasi</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tableRowParam.map((row) => (
                            <tr key={row.title}>
                                <td>{row.title}</td>
                                <td className="text-tabular-nums">
                                    {row.duration}
                                </td>
                                <td>
                                    <span
                                        className={joinClassNameHelper(
                                            'badge badge-subtle',
                                            `theme-${row.color}`,
                                        )}>
                                        {row.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <ul className="pagination mb-0">
                {[1, 2, 3].map((page) => (
                    <li key={page} className="page-item">
                        <span
                            className={joinClassNameHelper('page-link', {
                                active: page === 1,
                            })}>
                            {page}
                        </span>
                    </li>
                ))}
            </ul>
        </Card>
    </>
)

export default ComponentSampleThemePreview
