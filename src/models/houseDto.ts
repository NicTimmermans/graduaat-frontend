import { Trait } from "./trait"
import { wizard } from "./wizard"

export  interface HouseDto {
    id: string,
    name?: string,
    houseColours?: string,
    founder?: string,
    animal?: string,
    element?: string,
    ghost?: string,
    commonRoom?: string,
    heads: wizard[],
    traits: Trait[]
}