import { createBrowserRouter } from "react-router-dom";
import PokemonBrowser from "../views/PokemonBrowse";
import PokemonDetails from "../views/PokemonDetails";
import { laodPokemonDetails, loadPokemonList } from "../loaders/loaders";
import ErrorPage from "../views/ErrorPage";

const routes = createBrowserRouter([
    {
        path: '/',
        errorElement: <ErrorPage />,
        children: [
            { index: true, element: <PokemonBrowser />, loader: loadPokemonList },
            { path: "details/:id", element: <PokemonDetails />, loader: laodPokemonDetails }
        ]
    }
])

export default routes;