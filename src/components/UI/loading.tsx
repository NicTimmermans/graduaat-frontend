import {FunctionComponent, useContext} from 'react'
import {HouseInfoContext} from '../../mainContent'

const Loading: FunctionComponent = () => {
  const {currentHouseInfo} = useContext(HouseInfoContext)
  return (
    <div>
      <p style={{color: currentHouseInfo.primaryColor}} className="fs-3">
        Loading...
      </p>
    </div>
  )
}

export default Loading
