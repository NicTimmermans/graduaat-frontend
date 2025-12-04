import {FunctionComponent, useContext} from 'react'
import ElixirCard from '../../components/UI/ElixirCard'
import {Col, Container, Row} from 'react-bootstrap'
import {HouseInfoContext} from '../../mainContent'
import {ElixirDto} from '../../models/elixirDto'

interface ElixirListProps {
  elixirs: ElixirDto[]
}

const ElixirList: FunctionComponent<ElixirListProps> = ({elixirs}) => {
  const {currentHouseInfo} = useContext(HouseInfoContext)

  return (
    <Container fluid className="border-5" style={{border: 'solid', borderColor: currentHouseInfo.primaryColor}}>
      <Row className="row-cols-3">
        {elixirs.map(elixir => (
          <Col className="p-4" key={elixir.id}>
            <ElixirCard elixir={elixir}></ElixirCard>
          </Col>
        ))}
      </Row>
    </Container>
  )
}

export default ElixirList
