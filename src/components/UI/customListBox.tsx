import {Listbox, createListCollection} from '@ark-ui/react/listbox'
import {FunctionComponent, SetStateAction, useContext} from 'react'
import {HouseInfoContext} from '../../mainContent'

interface CustomListBoxProps {
  maxSelected: number
  items: string[]
  selectedItems: string[]
  setValue: (value: SetStateAction<string[]>) => void
}

const CustomListBox: FunctionComponent<CustomListBoxProps> = ({maxSelected, items, selectedItems, setValue}) => {
  const {currentHouseInfo} = useContext(HouseInfoContext)

  const hasReachedMax = (value: string[]) => value.length >= maxSelected

  const collection = createListCollection({
    items: items.map(item => ({
      value: item,
      disabled: hasReachedMax(selectedItems) && !selectedItems.includes(item),
    })),
  })
  const handleValueChange = (details: Listbox.ValueChangeDetails) => {
    setValue(details.value)
  }

  return (
    <div>
      <Listbox.Root
        collection={collection}
        selectionMode="multiple"
        onValueChange={handleValueChange}
        className="text-start">
        <Listbox.Label style={{color: currentHouseInfo.primaryColor}} className="fs-3">
          Choose five traits: {selectedItems.length}/{maxSelected}
        </Listbox.Label>
        <Listbox.Content
          className="listbox-content text-center"
          style={{background: currentHouseInfo.primaryColor, borderColor: currentHouseInfo.secondaryColor}}>
          {collection.items.map(item => (
            <Listbox.Item
              className={`listbox-item m-3 p-1 ${currentHouseInfo.name.toLowerCase()}`}
              key={item.value}
              item={item}>
              <Listbox.ItemText>{item.value}</Listbox.ItemText>
              <Listbox.ItemIndicator />
            </Listbox.Item>
          ))}
        </Listbox.Content>
      </Listbox.Root>
    </div>
  )
}

export default CustomListBox
