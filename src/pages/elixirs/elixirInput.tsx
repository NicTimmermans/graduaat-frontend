import {FunctionComponent, SetStateAction, useState} from 'react'
import {Col, Container, Row} from 'react-bootstrap'
import CustomInputField from '../../components/UI/customInputField'
import CustomSelect from '../../components/UI/customSelect'
import CustomButton from '../../components/UI/customButton'
import {ElixirsQueryParam} from '../../models/elixirsQueryParam'

interface ElixirInputProps {
  filter: (value: SetStateAction<ElixirsQueryParam>) => void
}

const ElixirInput: FunctionComponent<ElixirInputProps> = ({filter}) => {
  const [nameInput, setNameInput] = useState('')
  const [difficultyInput, setDifficultyInput] = useState('All')
  const [ingredientInput, setIngredientInput] = useState('')
  return (
    <Container className="my-5">
      <Row>
        <Col>
          <CustomInputField label="Name" value={nameInput} changeHandler={setNameInput}></CustomInputField>
        </Col>
        <Col>
          <CustomSelect label="Difficulty" value={difficultyInput} changeHandler={setDifficultyInput}></CustomSelect>
        </Col>
        <Col>
          <CustomInputField
            label="Ingredient"
            value={ingredientInput}
            changeHandler={setIngredientInput}></CustomInputField>
        </Col>
        <Col>
          <CustomButton
            onClick={() =>
              filter({
                name: nameInput,
                difficulty: difficultyInput,
                ingredient: ingredientInput,
              } as ElixirsQueryParam)
            }>
            Filter
          </CustomButton>
        </Col>
      </Row>
    </Container>
  )
}

export default ElixirInput
