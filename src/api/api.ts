import { PokemonDetailedItemResponse, PokemonDetailsItem, PokemonListResponse, PokemonPageObj } from "../models/pokemonModels";
import { formatPokemonDetailsItem, getPageOffset } from "../utils/utils";

export async function fetchPokemonPage(pageNumber: string): Promise<PokemonPageObj> {

    const pageOffset = getPageOffset(pageNumber);

    const url = new URL(process.env.REACT_APP_BASE_API_URL!); 
    url.searchParams.set('limit', process.env.REACT_APP_PAGE_LIMIT!);
    url.searchParams.set('offset', pageOffset.toString());
    
    const response = await fetch(url);

    if (!response.ok) {
        const error =  new Error(JSON.stringify({data: "Error while fetching pokemon list!"}));
        error.name = "CustomError";
        throw error;
    }

    const resData: PokemonListResponse = await response.json();

    const detailedPokemons = await Promise.all(
        resData.results.map( async (pokeListItem) => {            
            const item = await fetchPokemonItem(pokeListItem.url);
            item.count = resData.count;
            return item;
        })
    )

    return {list: detailedPokemons, count: resData.count} ;
}

export async function fetchPokemonItem(url: string): Promise<PokemonDetailsItem> {
    
    const response = await fetch(url!);

    if (!response.ok) {
        const error =  new Error(JSON.stringify({data: "Error while fetching pokemon Item!"}));
        error.name = "CustomError";
        throw error;
    }

    const resData: PokemonDetailedItemResponse = await response.json();
    const formattedItem = formatPokemonDetailsItem(resData, url);
    return formattedItem;

}

export async function fetchPokemonItemWithId(id: string): Promise<PokemonDetailsItem> {
    const url = `${process.env.REACT_APP_BASE_API_URL}/${id}`;
    return fetchPokemonItem(url);
}