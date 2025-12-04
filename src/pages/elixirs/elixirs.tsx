import {Suspense, type FunctionComponent} from 'react'
import CustomTitle from '../../components/UI/customTitle'
import Loading from '../../components/UI/loading'
import ElixirsContent from './ElixirsContent'

const Elixirs: FunctionComponent = () => {
  return (
    <div className="mt-4">
      <CustomTitle cssClass="custom-title">Elixirs</CustomTitle>
      <Suspense fallback={<Loading></Loading>}>
        <ElixirsContent></ElixirsContent>
      </Suspense>
    </div>
  )
}

export default Elixirs
