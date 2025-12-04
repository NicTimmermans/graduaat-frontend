import {FunctionComponent, MouseEventHandler, PropsWithChildren, useContext} from 'react'
import {Button} from 'react-bootstrap'
import {HouseInfoContext} from '../../mainContent'

interface CustomButtonProps extends PropsWithChildren {
  onClick: MouseEventHandler<HTMLButtonElement>
}

const CustomButton: FunctionComponent<CustomButtonProps> = ({onClick, children}) => {
  const {currentHouseInfo} = useContext(HouseInfoContext)
  return (
    <Button
      className="m-2 px-3 py-2 fs-3"
      style={{
        background: currentHouseInfo.primaryColor,
        color: currentHouseInfo.secondaryColor,
        fontWeight: 'bold',
        border: 'solid',
        borderColor: currentHouseInfo.secondaryColor,
      }}
      onClick={onClick}>
      {children}
    </Button>
  )
}
export default CustomButton
