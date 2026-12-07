import Card from '@/component/card/Card'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import {
    paletteGroupParam,
    semanticStatusParam,
} from '../param/themePreview.param'

const ColorPaletteThemePreview = () => (
    <Card title="Warna (--gx-*)" className="mb-4">
        {paletteGroupParam.map((group) => (
            <div key={group.label} className="mb-3">
                <div className="label-12 text-neutral-300 mb-2">
                    {group.label}
                </div>
                <div className="row g-2">
                    {group.keys.map((key) => (
                        <div key={key} className="col-6 sm:col-4 lg:col-2">
                            <div
                                className={joinClassNameHelper(
                                    'py-4 b-rad-8 border border-neutral-500',
                                    `bg-${key}`,
                                )}
                            />
                            <div className="caption text-neutral-200 mt-1">
                                {key}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        ))}

        <div className="label-12 text-neutral-300 mb-2">
            Status semantic (.status-&lt;warna&gt;-&lt;n&gt;)
        </div>
        <div className="d-flex flex-wrap gap-2">
            {semanticStatusParam.map((color) => (
                <span
                    key={color}
                    className={joinClassNameHelper(
                        'px-2 py-1 b-rad-4 caption',
                        `status-${color}-500`,
                    )}>
                    {color}-500
                </span>
            ))}
        </div>
    </Card>
)

export default ColorPaletteThemePreview
