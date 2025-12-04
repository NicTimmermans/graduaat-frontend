import {FunctionComponent, PropsWithChildren, useContext} from 'react'
import {HouseInfoContext} from '../../mainContent'

interface customTitleProps extends PropsWithChildren {
  cssClass: string
}

const CustomTitle: FunctionComponent<customTitleProps> = ({children, cssClass}) => {
  const {currentHouseInfo} = useContext(HouseInfoContext)
  return (
    <h1 style={{color: currentHouseInfo.primaryColor}} className={cssClass}>
      {children}
    </h1>
  )
}
export default CustomTitle
