import {Suspense, useContext, type FunctionComponent} from 'react'
import CustomTitle from '../../components/UI/customTitle'
import SortingForm from './sortingForm'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import SortingResult from './sortingResult'
import Loading from '../../components/UI/loading'
import {HouseInfoContext} from '../../mainContent'

const Sorting: FunctionComponent = () => {
  const {currentHouseInfo} = useContext(HouseInfoContext)
  return (
    <div className="mt-4 text-center">
      <CustomTitle cssClass="custom-title">
        {currentHouseInfo.name === 'Hogwarts' ? 'You have not been sorted yet!' : 'You have been sorted into'}
      </CustomTitle>
      <CustomTitle cssClass="custom-title-large">
        {currentHouseInfo.name === 'Hogwarts' ? ' ' : currentHouseInfo.name}
      </CustomTitle>
      <Container fluid>
        <Row>
          <Col className="px-5">
            <Suspense fallback={<Loading></Loading>}>
              <SortingForm></SortingForm>
            </Suspense>
          </Col>
          <Col>
            <Suspense fallback={<Loading></Loading>}>
              <SortingResult></SortingResult>
            </Suspense>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Sorting
