import {FunctionComponent} from 'react'
import {Route, Routes} from 'react-router'
import Home from '../pages/home/home'
import Sorting from '../pages/sorting/sorting'
import Elixirs from '../pages/elixirs/elixirs'

const Routing: FunctionComponent = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/sorting" element={<Sorting />} />
      <Route path="/elixirs" element={<Elixirs />} />
    </Routes>
  )
}

export default Routing
