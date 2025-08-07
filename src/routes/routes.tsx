import { createBrowserRouter } from "react-router-dom";
import PokemonBrowser from "../views/PokemonBrowse";
import PokemonDetails from "../views/PokemonDetails";
import { loadPokemonList } from "../loaders/loaders";

const routes = createBrowserRouter([
    {
        path: '/',
        children: [
            { index: true, element: <PokemonBrowser />, loader: loadPokemonList },
            { path: "details/:id", element: <PokemonDetails /> }
        ]
    }
])

export default routes;