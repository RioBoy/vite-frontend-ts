type BaseEmployeeType = {
    id: number
    name: string
}

// Main Type
export type SearchEmployeeResponse = Partial<{
    id: string
    employeeNo: string
    fullName: string
    givenName: string
    surname: string
    employeePhoto: string
    companyOffice: BaseEmployeeType
    employment: {
        department: BaseEmployeeType
        division: BaseEmployeeType
        jobPosition: BaseEmployeeType
        section: BaseEmployeeType
    }
}>
