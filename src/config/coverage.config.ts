// FDB (warna pin berdasarkan availablePorts, sama dengan base app)
export const COVERAGE_FDB_LIMITED_PORT: number = 3

export const IS_FDB_FULL = (availablePorts: number = 0): boolean =>
    availablePorts < 1

export const IS_FDB_LIMITED = (availablePorts: number = 0): boolean =>
    availablePorts >= 1 && availablePorts < COVERAGE_FDB_LIMITED_PORT

// Ukuran ikon [width, height] dalam pixel
export const COVERAGE_FDB_ICON_SIZE: [number, number] = [27, 40]
export const COVERAGE_POLE_ICON_SIZE: [number, number] = [8, 90]

// Boundary (titik batas area, digambar sebagai lingkaran merah)
export const COVERAGE_BOUNDARY_RADIUS: number = 8
export const COVERAGE_BOUNDARY_COLOR: string = '#f90000'
