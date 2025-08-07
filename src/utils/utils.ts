import { Ability, PokemonDetailedItemResponse, PokemonDetailsItem } from "../models/pokemonModels";

export function formatPokemonDetailsItem(itemRes: PokemonDetailedItemResponse, url: string): PokemonDetailsItem {


    const formattedObj: PokemonDetailsItem = {
        name: itemRes.name,
        sprite: itemRes.sprites.other["official-artwork"].front_default,
        height: itemRes.height,
        weight: itemRes.weight,
        baseExperience: itemRes.base_experience,
        types: getPokeTypes(itemRes),
        abilities: getPokeAbilities(itemRes),
        url: url,
        stats: getStats(itemRes)
    } 

    return formattedObj;
}

function getPokeTypes(itemRes: PokemonDetailedItemResponse): string [] {
    const typesRes = itemRes.types;
    const formattedTypes = typesRes.map((typeItem) => {
        return typeItem.type.name;
    })
    return formattedTypes;

}

function getStats(itemRes: PokemonDetailedItemResponse): {name: string, baseStat: string}[] {
    const statsRes = itemRes.stats;
    const formattedStats = statsRes.map((stat) => {
        const formattedStat = {
            name: stat.stat.name,
            baseStat: stat.base_stat
        }
        return formattedStat;
    })
    return formattedStats;
}

function getPokeAbilities(itemRes: PokemonDetailedItemResponse): Ability [] {
    const abilitiesRes = itemRes.abilities;
    const formattedAbilities: Ability[] = abilitiesRes.map((abilityItem) => {
        const formattedItem: Ability = {
            name: abilityItem.ability.name,
            isHidden: abilityItem.is_hidden
        } 
        return formattedItem;
    })

    return formattedAbilities;

}

export function getPageOffset(pageNumber: string): number {

    const number = parseInt(pageNumber);
    return number*parseInt(process.env.REACT_APP_PAGE_LIMIT!);

}