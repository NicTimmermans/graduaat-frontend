import {createContext, FunctionComponent, useState} from 'react'
import {QueryClient, QueryClientProvider} from '@tanstack/react-query'
import {BrowserRouter} from 'react-router'
import Routing from './navigation/routing.tsx'
import CustomNavbar from './navigation/customNavbar.tsx'
import './style.css'

import {HouseInfo} from './models/houseInfo.ts'
import {GetHouseInfo} from './data/houseInfoData.ts'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: import.meta.env.PROD,
    },
  },
})

interface IHouseInfoContext {
  currentHouseInfo: HouseInfo
  changeCurrentHouseInfo: (newHouseInfo: HouseInfo) => void
}

export const HouseInfoContext = createContext<IHouseInfoContext>({
  currentHouseInfo: GetHouseInfo('Hogwarts'),
  changeCurrentHouseInfo: (): void => {
    console.warn('An implementation for this method has not been provided.')
  },
})
const MainContent: FunctionComponent = () => {
  const [currentHouseInfo, setCurrentHouseInfo] = useState(GetHouseInfo('Hogwarts'))

  const changeCurrentHouseInfo = (newHouseInfo: HouseInfo) => {
    setCurrentHouseInfo(newHouseInfo)
  }
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <HouseInfoContext.Provider value={{currentHouseInfo, changeCurrentHouseInfo}}>
          <CustomNavbar />
          <div className="pt-5"></div>
          <div className="w-auto block m-4">
            <Routing />
          </div>
        </HouseInfoContext.Provider>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default MainContent
