import {FunctionComponent, useContext} from 'react'
import {useGetHousesById} from '../../api/wizardWorld'
import {HouseInfoContext} from '../../mainContent'
import HouseCard from '../../components/UI/houseCard'

const SortingResult: FunctionComponent = () => {
  const {currentHouseInfo} = useContext(HouseInfoContext)
  const {data: house} = useGetHousesById(currentHouseInfo.apiId)

  return <HouseCard house={house}></HouseCard>
}

export default SortingResult
