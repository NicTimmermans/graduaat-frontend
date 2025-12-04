import { Ingredient } from "./ingredient"
import { wizard } from "./wizard"

export interface ElixirDto {
    id: string,
    name?: string,
    effect?: string,
    sideEffects?: string,
    characteristics?: string,
    time?: string,
    difficulty: string,
    ingredients: Ingredient[],
    inventors: wizard[],
    manufacturer?: string
}