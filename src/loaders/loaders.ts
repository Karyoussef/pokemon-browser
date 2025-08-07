import { fetchPokemonPage } from "../api/api";
import { LoaderFunctionArgs } from "react-router-dom";
import { modes } from "../models/pokemonModels";

export async function loadPokemonList({ request }: LoaderFunctionArgs) {

    const url = new URL(request.url);
    const currMode = url.searchParams.get("mode");

    if (currMode !== modes.PAGINATED) {
        return;
    }

    let pageNumber = '0';

    if (url.searchParams.get("page")) {
        pageNumber = url.searchParams.get("page")!;
    }

    const list = await fetchPokemonPage(pageNumber);
    return list;
}