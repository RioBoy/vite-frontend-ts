import { sortBy } from 'lodash'
import {
    ColorGroupMappingResponse,
    ColorMapping,
    GroupOptionColor,
} from '@/common/dataForm/type/dataForm.type'

// Warna badge dari setting color mapping (service business)
export const backgroundColorAndColorMapping = (
    vm: Partial<Pick<ColorMapping, 'backgroundColor' | 'color'>> = {},
): { backgroundColor: string; color: string } => ({
    backgroundColor: vm?.backgroundColor || '#f0f0f5',
    color: vm?.color || '#454560',
})

// Urutkan warna berdasarkan angka di nama (mis. red-100, red-200)
const colorLevel = (name: string = ''): number =>
    parseInt(name.split('-')[1], 10) || 0

// Response color mapping → grup option react-select
export const formatGroupOptionColor = (
    list: ColorGroupMappingResponse[] = [],
): GroupOptionColor[] =>
    list.map((group) => ({
        label: group?.name,
        options: sortBy(group?.colors || [], (vm) => colorLevel(vm.name)).map(
            (vm) => ({
                value: vm.id,
                label: vm.name,
                backgroundColor: vm.backgroundColor,
                color: vm.color,
            }),
        ),
    }))
