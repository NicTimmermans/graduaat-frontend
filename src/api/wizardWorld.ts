import { useSuspenseQuery, UseSuspenseQueryResult } from "@tanstack/react-query"
import { ElixirDto } from "../models/elixirDto"
import { HouseDto } from "../models/houseDto"
import { wizard } from "../models/wizard"
import { Trait } from "../models/trait"
import { ElixirsQueryParam } from "../models/elixirsQueryParam"


// TanStack Queries
// -------------------------------------------------------------

export const useGetHouses = (): UseSuspenseQueryResult<HouseDto[], Error> => {
  return useSuspenseQuery({
    queryKey: ['Houses'],
    queryFn: () => getHouses(),
    staleTime: Infinity,
  })
}
export const useGetHousesById = (id: string): UseSuspenseQueryResult<HouseDto, Error> => {
  return useSuspenseQuery({
    queryKey: ['Houses', id],
    queryFn: () => getHousesById(id),
  })
}
export const useGetElixirs = (params: ElixirsQueryParam): UseSuspenseQueryResult<ElixirDto[], Error> => {
  return useSuspenseQuery({
    queryKey: ['Elixirs', params.name, params.difficulty, params.ingredient],
    queryFn: () => getElixirs(params),
    staleTime: Infinity,
  })
}
// API functions
// -------------------------------------------------------------


const baseUrl = 'https://wizard-world-api.herokuapp.com'

const getHouses = async (): Promise<HouseDto[]> => {

  const url = new URL('/Houses', baseUrl)

  const response = await fetch(url)
  const data = (await response.json()) as HouseDto[]
  return data
}
const getHousesById = async (id: string): Promise<HouseDto> => {
    if (id === "" || id === null || id === undefined) {
        return {
            id: "",
            heads: [] as wizard[],
            traits: [] as Trait[],
        } as HouseDto
    }

  const url = new URL(`/Houses/${id}`, baseUrl)

  const response = await fetch(url)
  const data = (await response.json()) as HouseDto
  return data
}
const getElixirs = async (params: ElixirsQueryParam): Promise<ElixirDto[]> => {

  const url = new URL('/Elixirs', baseUrl)
  if (params.name !== "") {
    url.searchParams.set('Name', params.name)
  }
  if (params.difficulty !== "All") {
    url.searchParams.set('Difficulty', params.difficulty)
  }
  if (params.ingredient !== "") {
    url.searchParams.set('Ingredient', params.ingredient)
  }

  const response = await fetch(url)
  const data = (await response.json()) as ElixirDto[]
  return data
}