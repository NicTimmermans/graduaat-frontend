import {FunctionComponent, useContext} from 'react'
import {ElixirDto} from '../../models/elixirDto'
import {HouseInfoContext} from '../../mainContent'
import {Card, ListGroup} from 'react-bootstrap'

interface ElixirCardProps {
  elixir: ElixirDto
}

const ElixirCard: FunctionComponent<ElixirCardProps> = ({elixir}) => {
  const {currentHouseInfo} = useContext(HouseInfoContext)

  return (
    <Card
      style={{
        backgroundColor: currentHouseInfo.primaryColor,
        borderColor: currentHouseInfo.secondaryColor,
        color: currentHouseInfo.secondaryColor,
        borderWidth: 3,
      }}>
      <Card.Body className="text-start">
        <Card.Subtitle className={elixir.name ? 'fs-4 m-2' : 'd-none'}>Name:&emsp;{elixir.name}</Card.Subtitle>
        <Card.Subtitle className={elixir.effect ? 'fs-4 m-2' : 'd-none'}>Effect:&emsp;{elixir.effect}</Card.Subtitle>
        <Card.Subtitle className={elixir.sideEffects ? 'fs-4 m-2' : 'd-none'}>
          SideEffects:&emsp;{elixir.sideEffects}
        </Card.Subtitle>
        <Card.Subtitle className={elixir.characteristics ? 'fs-4 m-2' : 'd-none'}>
          Characteristics:&emsp;{elixir.characteristics}
        </Card.Subtitle>
        <Card.Subtitle className={elixir.time ? 'fs-4 m-2' : 'd-none'}>Time:&emsp;{elixir.time}</Card.Subtitle>
        <Card.Subtitle className={elixir.difficulty ? 'fs-4 m-2' : 'd-none'}>
          Difficulty:&emsp;{elixir.difficulty}
        </Card.Subtitle>
        <Card.Subtitle className={elixir.manufacturer ? 'fs-4 m-2' : 'd-none'}>
          Manufacturer:&emsp;{elixir.manufacturer}
        </Card.Subtitle>
        <ListGroup className="list-group-flush">
          <Card.Subtitle className={elixir.inventors.length > 0 ? 'fs-4 m-2' : 'd-none'}>Inventors:</Card.Subtitle>
          <ListGroup.Item
            className={elixir.inventors.length > 0 ? '' : 'd-none'}
            style={{
              backgroundColor: currentHouseInfo.secondaryColor,
              color: currentHouseInfo.primaryColor,
            }}>
            {elixir.inventors.map(inventor => (
              <Card.Text key={inventor.id} className="fs-5 m-2">
                - {inventor.firstName} {inventor.lastName}
              </Card.Text>
            ))}
          </ListGroup.Item>
          <Card.Subtitle className={elixir.ingredients.length > 0 ? 'fs-4 m-2' : 'd-none'}>Ingredient:</Card.Subtitle>
          <ListGroup.Item
            className={elixir.ingredients.length > 0 ? '' : 'd-none'}
            style={{
              backgroundColor: currentHouseInfo.secondaryColor,
              color: currentHouseInfo.primaryColor,
            }}>
            {elixir.ingredients.map(ingredient => (
              <Card.Text key={ingredient.id} className="fs-5 m-2">
                - {ingredient.name}
              </Card.Text>
            ))}
          </ListGroup.Item>
        </ListGroup>
      </Card.Body>
    </Card>
  )
}

export default ElixirCard
