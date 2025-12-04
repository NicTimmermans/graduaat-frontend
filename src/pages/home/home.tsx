import {type FunctionComponent} from 'react'
import HouseEmblem from '../../components/UI/houseEmblem'
import CustomTitle from '../../components/UI/customTitle'
import NavigationButton from '../../components/UI/navigationButton'
import {Col, Container, Row} from 'react-bootstrap'
import CustomFigure from '../../components/UI/customFigure'

const Home: FunctionComponent = () => {
  return (
    <Container fluid>
      <Row>
        <Col className="text-center align-content-center mt-5">
          <CustomFigure width={350} height={350} alt="Sorting" src="src/assets/img/Sorting.png"></CustomFigure>
          <CustomTitle cssClass="custom-title">Get sorted</CustomTitle>
          <NavigationButton to="/sorting">Sorting</NavigationButton>
        </Col>
        <Col className="text-center col-6">
          <CustomTitle cssClass="custom-title-large">Welkom to Hogwarts</CustomTitle>
          <HouseEmblem fixedSize={true}></HouseEmblem>
        </Col>
        <Col className="text-center align-content-center mt-5">
          <CustomFigure width={350} height={350} alt="Elixirs" src="src/assets/img/Elixirs.png"></CustomFigure>
          <CustomTitle cssClass="custom-title">Study elixirs</CustomTitle>
          <NavigationButton to="/sorting">Elixirs</NavigationButton>
        </Col>
      </Row>
    </Container>
  )
}

export default Home
