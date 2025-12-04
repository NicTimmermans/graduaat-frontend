import {FunctionComponent, useContext} from 'react'
import CustomNavItem from './customNavItem'
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import {HouseInfoContext} from '../mainContent'

const CustomNavbar: FunctionComponent = () => {
  const {currentHouseInfo} = useContext(HouseInfoContext)

  return (
    <Navbar style={{background: currentHouseInfo.primaryColor}} expand="lg" fixed="top">
      <Container fluid="true" className="mx-4">
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <CustomNavItem to="/">Home</CustomNavItem>
            <CustomNavItem to="/sorting">Sorting</CustomNavItem>
            <CustomNavItem to="/elixirs">Elixirs</CustomNavItem>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default CustomNavbar
