import {FunctionComponent, SetStateAction, useContext} from 'react'
import {createListCollection, Select} from '@ark-ui/react/select'
import {Portal} from '@ark-ui/react/portal'
import {HouseInfoContext} from '../../mainContent'

interface CustomSelectProps {
  label: string
  value: string
  changeHandler: (value: SetStateAction<string>) => void
}

const CustomSelect: FunctionComponent<CustomSelectProps> = ({label, value, changeHandler}) => {
  const {currentHouseInfo} = useContext(HouseInfoContext)
  const collection = createListCollection({
    items: ['All', 'Unknown', 'Advanced', 'Moderate', 'Beginner', 'OrdinaryWizardingLevel', 'OneOfAKind'],
  })

  const handleValueChange = (details: Select.ValueChangeDetails) => {
    changeHandler(details.value[0])
  }

  return (
    <Select.Root collection={collection} onValueChange={handleValueChange} value={[value]}>
      <Select.Label style={{color: currentHouseInfo.primaryColor}} className="fs-3">
        {label}
      </Select.Label>
      <Select.Control>
        <Select.Trigger
          style={{
            background: currentHouseInfo.primaryColor,
            borderColor: currentHouseInfo.secondaryColor,
            color: currentHouseInfo.secondaryColor,
            border: 'solid',
            width: 200,
            padding: 10,
          }}>
          <Select.ValueText placeholder="All" />
        </Select.Trigger>
      </Select.Control>
      <Portal>
        <Select.Positioner>
          <Select.Content
            style={{
              background: currentHouseInfo.primaryColor,
              borderColor: currentHouseInfo.secondaryColor,
              color: currentHouseInfo.secondaryColor,
              border: 'solid',
              width: 200,
            }}>
            <Select.ItemGroup>
              {collection.items.map(item => (
                <Select.Item
                  key={item}
                  item={item}
                  style={{
                    borderColor: currentHouseInfo.secondaryColor,
                    border: 'solid',
                    borderWidth: 1,
                    padding: 10,
                  }}>
                  <Select.ItemText>{item}</Select.ItemText>
                </Select.Item>
              ))}
            </Select.ItemGroup>
          </Select.Content>
        </Select.Positioner>
      </Portal>
      <Select.HiddenSelect />
    </Select.Root>
  )
}

export default CustomSelect
