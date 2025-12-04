import {FunctionComponent, PropsWithChildren, useContext} from 'react'
import {HouseInfoContext} from '../../mainContent'
import {NavLink} from 'react-router'

interface NavigationButtonProps extends PropsWithChildren {
  to: string
}

const NavigationButton: FunctionComponent<NavigationButtonProps> = ({to, children}) => {
  const {currentHouseInfo} = useContext(HouseInfoContext)
  return (
    <NavLink
      className="m-2 px-4 py-3 fs-1 btn"
      style={{
        background: currentHouseInfo.primaryColor,
        border: 'solid',
        borderColor: currentHouseInfo.secondaryColor,
        color: currentHouseInfo.secondaryColor,
        fontWeight: 'bold',
      }}
      to={to}>
      {children}
    </NavLink>
  )
}
export default NavigationButton
