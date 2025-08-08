import exp from "constants"

export interface PokemonListItem {
    name: string,
    url: string,
}

export interface PokemonListResponse {
    results: PokemonListItem[],
    count: number;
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
    ],
    stats: [
        {
            base_stat: string,
            stat: {
                name: string
            }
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
    url: string,
    stats: {name: string, baseStat: string}[],
    count?: number;
    
}

export interface PokemonPageObj {
    list: PokemonDetailsItem[],
    count: number
}

export interface Ability {
    name: string,
    isHidden: boolean
}

export const modes = {
    PAGINATED: "paginated",
    INFINITE: "infinite"
}

export interface PokeListContextType {

    currPage: number,
    setCurrPage: React.Dispatch<React.SetStateAction<number>>,
    list: PokemonDetailsItem[],
    setList: React.Dispatch<React.SetStateAction<PokemonDetailsItem[]>>,
    isLoading: boolean,
    setIsLoading: React.Dispatch<React.SetStateAction<boolean>>

}