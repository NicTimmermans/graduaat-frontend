import {Suspense, useState, type FunctionComponent} from 'react'
import ElixirList from './elixirList'
import ElixirInput from './elixirInput'
import Loading from '../../components/UI/loading'
import {useGetElixirs} from '../../api/wizardWorld'
import {ElixirsQueryParam} from '../../models/elixirsQueryParam'

const ElixirsContent: FunctionComponent = () => {
  const [elixirsQueryParam, setElixirsQueryParam] = useState({
    name: '',
    difficulty: 'All',
    ingredient: '',
  } as ElixirsQueryParam)

  const {data: elixirs} = useGetElixirs(elixirsQueryParam)

  return (
    <Suspense fallback={<Loading></Loading>}>
      <ElixirInput filter={setElixirsQueryParam}></ElixirInput>
      <ElixirList elixirs={elixirs}></ElixirList>
    </Suspense>
  )
}

export default ElixirsContent
