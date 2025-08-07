import exp from "constants"

export interface PokemonListItem {
    name: string,
    url: string
}

export interface PokemonListResponse {
    results: PokemonListItem[]
}

export interface PokemonDetailedItemResponse {
    name: string,
    sprites: {
        other: {
            ['official-artwork']: {
                front_default: string
            }
        }
    },
    height: number,
    weight: number,
    base_experience: number,
    types: [
        {
            type: {
                name: string
            }
        }
    ],
    abilities: [
        {
            ability: {
                name: string
            },
            is_hidden: boolean
        }
    ]

}


export interface PokemonDetailsItem {
    name: string,
    sprite: string,
    height: number,
    weight: number,
    baseExperience: number,
    types: string [],
    abilities: Ability [],
    url: string
}

export interface Ability {
    name: string,
    isHidden: boolean
}

export const modes = {
    PAGINATED: "paginated",
    INFINITE: "infinite"
}