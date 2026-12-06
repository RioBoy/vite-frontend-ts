import { FC } from 'react'
import { IconBaseProps } from './type/general.type'

// iconsax-react 0.0.8 memakai defaultProps (variant, color, size) yang tidak lagi
// diterapkan React 19 pada function component, sehingga ikon tanpa props tidak
// terlihat. Semua ikon iconsax dirender lewat komponen ini; default-nya sama
// dengan default library.
const IconBase: FC<IconBaseProps> = ({
    icon: IconComponent,
    variant = 'Linear',
    color = 'currentColor',
    size = '24',
    ...props
}) => <IconComponent variant={variant} color={color} size={size} {...props} />

export default IconBase
