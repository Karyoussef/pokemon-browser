import { createContext, ReactNode, useState } from "react";
import { PokeListContextType, PokemonDetailsItem } from "../models/pokemonModels";

export const PokeListContext = createContext<PokeListContextType | null>(null);


const PokeListProvider: React.FC<{children: ReactNode}> = ({ children }) => {

    const [currPage, setCurrPage] = useState(0);
    const [list, setList] = useState<PokemonDetailsItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const initValue:PokeListContextType = {
        list: list,
        setList: setList,
        currPage: currPage,
        setCurrPage: setCurrPage,
        isLoading: isLoading,
        setIsLoading: setIsLoading
    }

    return (
        <PokeListContext.Provider value={initValue}>
            {children}
        </PokeListContext.Provider>
    )

}

export default PokeListProvider;