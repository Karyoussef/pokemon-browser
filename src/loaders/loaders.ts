import { fetchPokemonItemWithId, fetchPokemonPage } from "../api/api";
import { LoaderFunctionArgs } from "react-router-dom";
import { modes, PokemonDetailsItem, PokemonPageObj } from "../models/pokemonModels";

export function loadPokemonList({ request }: LoaderFunctionArgs): { list: Promise<PokemonPageObj> } | undefined {

    const url = new URL(request.url);
    let currMode: string | null;
    if (!url.searchParams.has("mode")) {
        currMode = modes.PAGINATED;
    } else {
        currMode = url.searchParams.get("mode");
    }


    if (currMode !== modes.PAGINATED) {
        return;
    }

    let pageNumber = '0';

    if (url.searchParams.get("page")) {
        pageNumber = url.searchParams.get("page")!;
    }

    const list  =  fetchPokemonPage(pageNumber);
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