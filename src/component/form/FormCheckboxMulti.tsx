import { isArray, isEmpty } from 'lodash'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import FormCheckbox from './FormCheckbox'
import { FormCheckboxMultiProps } from './type/componentForm.type'

const FormCheckboxMulti = <T,>(props: FormCheckboxMultiProps<T>) => {
    const {
        className = '',
        label = '',
        name = '',
        classNameColumn = 'col-auto px-3',
        keyValue = 'id',
        keyLabel = 'name',

        dataObject = [],
        value = [],

        withCard = false,
        classNameCard = '',

        isArrayData = false,

        actions = {
            change: () => {},
        },

        other,
    } = props

    const checks = value || []

    const findChecks = (vl: string) => {
        const findIndex = checks.findIndex((vm) => vm == vl)

        return findIndex > -1 ? true : false
    }

    return (
        <div className={joinClassNameHelper('row', className)}>
            {label ? (
                <div className="col-md-12">
                    <label>{props.label}</label>
                </div>
            ) : null}

            {isArrayData && isArray(dataObject)
                ? dataObject.map((vm, index) => {
                      const isChecked = checks.find((e) => e == vm[keyValue])

                      return (
                          <div className={classNameColumn} key={index}>
                              <div
                                  className={joinClassNameHelper(
                                      withCard ? classNameCard : '',
                                      'w-100',
                                  )}>
                                  <FormCheckbox
                                      value={vm[keyValue]}
                                      label={vm[keyLabel]}
                                      defaultChecked={!isEmpty(isChecked)}
                                      name={name}
                                      className={'cursor-pointer p-3'}
                                      classNameLabel="cursor-pointer"
                                      id={'checkbox-' + index + name}
                                      other={other}
                                      change={actions.change}
                                  />
                              </div>
                          </div>
                      )
                  })
                : Object.keys(dataObject).map((type) => (
                      <div className="col-auto px-3" key={type}>
                          <FormCheckbox
                              value={dataObject[type]}
                              label={dataObject[type]}
                              defaultChecked={findChecks(dataObject[type])}
                              name={name}
                              classNameLabel="cursor-pointer"
                              id={'checkbox-' + type}
                              other={other}
                              change={actions.change}
                          />
                      </div>
                  ))}
        </div>
    )
}

export default FormCheckboxMulti
