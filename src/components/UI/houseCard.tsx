import {FunctionComponent, useContext} from 'react'
import {HouseInfoContext} from '../../mainContent'
import {HouseDto} from '../../models/houseDto'
import Card from 'react-bootstrap/Card'
import HouseEmblem from './houseEmblem'

interface HouseCardProps {
  house: HouseDto
}

const HouseCard: FunctionComponent<HouseCardProps> = ({house}) => {
  const {currentHouseInfo} = useContext(HouseInfoContext)

  return (
    <div>
      <Card
        style={{
          backgroundColor: currentHouseInfo.primaryColor,
          borderColor: currentHouseInfo.secondaryColor,
          color: currentHouseInfo.secondaryColor,
          borderWidth: 5,
          marginTop: 120,
        }}>
        <HouseEmblem fixedSize={false}></HouseEmblem>
        <Card.Body>
          <Card.Title className="fs-1 mb-5">{house.name}</Card.Title>
          <div className="text-start">
            <Card.Subtitle className={house.houseColours ? 'fs-4 m-2' : 'd-none'}>
              House Colours:&emsp;{house.houseColours}
            </Card.Subtitle>
            <Card.Subtitle className={house.founder ? 'fs-4 m-2' : 'd-none'}>
              Founder:&emsp;{house.founder}
            </Card.Subtitle>
            <Card.Subtitle className={house.animal ? 'fs-4 m-2' : 'd-none'}>Animal:&emsp;{house.animal}</Card.Subtitle>
            <Card.Subtitle className={house.element ? 'fs-4 m-2' : 'd-none'}>
              Element:&emsp;{house.element}
            </Card.Subtitle>
            <Card.Subtitle className={house.ghost ? 'fs-4 m-2' : 'd-none'}>Ghost:&emsp;{house.ghost}</Card.Subtitle>
            <Card.Subtitle className={house.commonRoom ? 'fs-4 m-2' : 'd-none'}>
              Common Room:&emsp;{house.commonRoom}
            </Card.Subtitle>
            <div className={house.heads.length > 0 ? '' : 'd-none'}>
              <Card.Subtitle className="fs-4 m-2">Heads:</Card.Subtitle>
              {house.heads.map(head => (
                <Card.Text key={head.id} className="fs-5 m-2">
                  - {head.firstName} {head.lastName}
                </Card.Text>
              ))}
            </div>
            <div className={house.traits.length > 0 ? '' : 'd-none'}>
              <Card.Subtitle className="fs-4 m-2">Traits:</Card.Subtitle>
              {house.traits.map(trait => (
                <Card.Text key={trait.id} className="fs-5 m-2">
                  - {trait.name}
                </Card.Text>
              ))}
            </div>
          </div>
        </Card.Body>
      </Card>
    </div>
  )
}

export default HouseCard
