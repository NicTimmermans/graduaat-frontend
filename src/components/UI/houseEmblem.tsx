import {FunctionComponent, useContext} from 'react'
import Figure from 'react-bootstrap/Figure'
import {HouseInfoContext} from '../../mainContent'

interface HouseEmblemProps {
  fixedSize: boolean
}

const HouseEmblem: FunctionComponent<HouseEmblemProps> = fixedSize => {
  const {currentHouseInfo} = useContext(HouseInfoContext)

  if (fixedSize) {
    return (
      <Figure className="p-2">
        <Figure.Image width={480} height={557} alt={currentHouseInfo.name} src={currentHouseInfo.emblem} />
      </Figure>
    )
  } else {
    return (
      <Figure className="p-2">
        <Figure.Image fluid alt={currentHouseInfo.name} src={currentHouseInfo.emblem} />
      </Figure>
    )
  }
}

export default HouseEmblem
