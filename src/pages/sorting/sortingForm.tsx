import {useContext, useState, type FunctionComponent} from 'react'
import CustomListBox from '../../components/UI/customListBox'
import CustomButton from '../../components/UI/customButton'
import {GetHouseInfo} from '../../data/houseInfoData'
import {HouseInfoContext} from '../../mainContent'
import {useGetHouses} from '../../api/wizardWorld'

const SortingForm: FunctionComponent = () => {
  const {changeCurrentHouseInfo} = useContext(HouseInfoContext)
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const {data: houses} = useGetHouses()

  const getOrderedTraitList = () => {
    const traitList: string[] = []
    houses.forEach(house => {
      house.traits.forEach(trait => {
        if (trait.name && !traitList.includes(trait.name)) {
          traitList.push(trait.name)
        }
      })
    })
    return traitList.sort((a, b) => a.localeCompare(b))
  }

  const calulateHouse = () => {
    const houseScores: Record<string, number> = {
      Gryffindor: 0,
      Ravenclaw: 0,
      Hufflepuff: 0,
      Slytherin: 0,
    }
    selectedItems.forEach(trait => {
      houses.forEach(house => {
        if (house.traits.some(t => t.name === trait)) {
          houseScores[house.name as string] = houseScores[house.name as string] + 1
        }
      })
    })
    const result = Object.entries(houseScores).reduce(
      (maxKey, [key, value]) => (value > houseScores[maxKey] ? key : maxKey),
      Object.keys(houseScores)[0],
    )
    return result
  }

  const sortIntoHouse = () => {
    if (selectedItems.length === 5) {
      changeCurrentHouseInfo(GetHouseInfo(calulateHouse()))
    }
  }

  const resetSorting = () => {
    changeCurrentHouseInfo(GetHouseInfo('none'))
  }

  return (
    <div>
      <div className="text-start">
        <CustomButton onClick={sortIntoHouse}>Get Sorted</CustomButton>
        <CustomButton onClick={resetSorting}>Reset Sorting</CustomButton>
      </div>
      <CustomListBox
        maxSelected={5}
        items={getOrderedTraitList()}
        selectedItems={selectedItems}
        setValue={setSelectedItems}></CustomListBox>
    </div>
  )
}

export default SortingForm
