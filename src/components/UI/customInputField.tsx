import {Field} from '@ark-ui/react/field'
import {FunctionComponent, SetStateAction, useContext} from 'react'
import {HouseInfoContext} from '../../mainContent'

interface CustomInputFieldProps {
  label: string
  value: string
  changeHandler: (value: SetStateAction<string>) => void
}

const CustomInputField: FunctionComponent<CustomInputFieldProps> = ({label, value, changeHandler}) => {
  const {currentHouseInfo} = useContext(HouseInfoContext)
  return (
    <Field.Root style={{display: 'flex', flexDirection: 'column'}}>
      <Field.Label style={{color: currentHouseInfo.primaryColor}} className="fs-3">
        {label}
      </Field.Label>
      <Field.Input
        style={{
          background: currentHouseInfo.primaryColor,
          borderColor: currentHouseInfo.secondaryColor,
          color: currentHouseInfo.secondaryColor,
          border: 'solid',
          width: 200,
          padding: 10,
        }}
        onChange={evt => changeHandler(evt.target.value)}
        value={value}
      />
    </Field.Root>
  )
}

export default CustomInputField
