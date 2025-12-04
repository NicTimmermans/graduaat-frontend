import {FunctionComponent} from 'react'
import {Container} from 'react-bootstrap'
import Figure from 'react-bootstrap/Figure'

interface CustomFigureProps {
  width: number
  height: number
  alt: string
  src: string
}

const CustomFigure: FunctionComponent<CustomFigureProps> = ({width, height, alt, src}) => {
  return (
    <Container fluid className="my-5">
      <Figure>
        <Figure.Image fluid={false} width={width} height={height} alt={alt} src={src} />
      </Figure>
    </Container>
  )
}

export default CustomFigure
