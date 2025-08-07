import { fetchPokemonItemWithId, fetchPokemonPage } from "../api/api";
import { LoaderFunctionArgs } from "react-router-dom";
import { modes, PokemonDetailsItem } from "../models/pokemonModels";
import exp from "constants";

export function loadPokemonList({ request }: LoaderFunctionArgs): { list: Promise<PokemonDetailsItem[]> } | undefined {

    const url = new URL(request.url);
    const currMode = url.searchParams.get("mode");

    if (currMode !== modes.PAGINATED) {
        return;
    }

    let pageNumber = '0';

    if (url.searchParams.get("page")) {
        pageNumber = url.searchParams.get("page")!;
    }

    const list =  fetchPokemonPage(pageNumber);
    return {
        list
    };
}

export function laodPokemonDetails( { request, params }: LoaderFunctionArgs ): { item: Promise<PokemonDetailsItem> } {

    const id = params.id;

    const item = fetchPokemonItemWithId(id!);

    return {
        item
    }

}