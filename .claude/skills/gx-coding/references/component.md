# Component Baru

## Langkah

1. Tentukan lokasi (lihat "Di Mana Menaruh Kode Baru" di [folder-structure.md](folder-structure.md)).
2. Definisikan tipe Props di folder `type/` terdekat.
3. Tulis komponen sebagai `FC<Props>`, destructure props dengan default, kumpulkan callback di `actions`. Komponen tanpa props ditulis `const Nama = () =>` tanpa `: FC`.
4. `export default` di bawah file.

## Tipe — `type/exampleFeature.type.ts`

```ts
export type CardExampleProps = {
    title?: string
    className?: string
    classNameBody?: string

    isLoading?: boolean

    actions?: {
        click: () => void
    }
}
```

## Komponen — `component/CardExample.tsx`

```tsx
import { FC } from 'react'
import Card from '@/component/card/Card'
import { BtnPrimary } from '@/component/general/Button'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import { CardExampleProps } from '../type/exampleFeature.type'

const CardExample: FC<CardExampleProps> = ({
    title = 'Example',
    className = '',
    classNameBody = '',

    isLoading = false,

    actions = {
        click: () => {},
    },
}) => {
    return (
        <Card
            title={title}
            className={joinClassNameHelper('mb-3', className)}
            classNameBody={classNameBody}>
            <BtnPrimary
                className="btn-sm"
                isLoading={isLoading}
                handle={actions.click}>
                Submit
            </BtnPrimary>
        </Card>
    )
}

export default CardExample
```

## Aturan

-   Komponen di `component/` tidak boleh memanggil API atau store. Kalau perlu, buat di `common/` atau di folder fitur.
-   Gunakan komponen yang sudah ada sebelum membuat yang baru (cek [catalog.md](catalog.md)).
-   Prop class pakai awalan `className` dan callback di `actions` (lihat [coding-standard.md](coding-standard.md)).
-   Komponen sub-fitur diberi nama `<Nama>.<tab>.tsx` dan nama komponen `<Nama><Tab>` (`Activation.home.tsx` → `ActivationHome`).
