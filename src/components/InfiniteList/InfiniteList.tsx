import { useEffect, useRef, useState } from "react";
import { PokemonDetailsItem } from "../../models/pokemonModels";
import { fetchPokemonPage } from "../../api/api";
import classes from './InfiniteList.module.css';
import PokemonCard from "../PokemonCard/PokemonCard";

const InfiniteList: React.FC = () => {

    const [currPage, setCurrPage] = useState(0);
    const [list, setList] = useState<PokemonDetailsItem[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        async function fetchPage(currPage: number) {
            setIsLoading(true);
            const pokemonPage = await fetchPokemonPage(currPage.toString());
            setList((prevList) => {
                return prevList.concat(pokemonPage);
            })
            setIsLoading(false);
        }
        fetchPage(currPage);
    }, [currPage])

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            if (isLoading) {
                return;
            }
            const entry = entries[0];
            if(entry.isIntersecting) {
                setCurrPage((prevPage) => {
                    return prevPage+1;
                })
            }
        })
        
        observer.observe(scrollRef.current!);
        
        return () => observer.disconnect()
    
    }, [])

    return (
        <>
            <div className="gridWrapper">
                {list.map(item => <PokemonCard item={item} key={item.name} />)}
            </div>
            <div className={classes.scrollElem} ref={scrollRef}>
            </div>
            {isLoading && <h1>Loading...</h1>}
        </>
    )
}

export default InfiniteList;