import {FunctionComponent, PropsWithChildren, useContext} from 'react'
import {NavLink} from 'react-router'
import {HouseInfoContext} from '../mainContent'

interface NavLinkProps extends PropsWithChildren {
  to: string
}

const CustomNavItem: FunctionComponent<NavLinkProps> = ({to, children}) => {
  const {currentHouseInfo} = useContext(HouseInfoContext)
  return (
    <NavLink
      style={{fontSize: '24px', fontWeight: 'bold', color: currentHouseInfo.secondaryColor}}
      className={'nav-link'}
      to={to}>
      {children}
    </NavLink>
  )
}

export default CustomNavItem
