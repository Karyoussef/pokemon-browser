import { useEffect, useRef, useState } from "react";
import { PokemonDetailsItem } from "../../models/pokemonModels";
import { fetchPokemonPage } from "../../api/api";
import classes from './InfiniteList.module.css';
import PokemonCard from "../PokemonCard/PokemonCard";
import { ClipLoader } from "react-spinners";
import { useContext } from "react";
import { PokeListContext } from "../../Contexts/PokeListProvider";

const InfiniteList: React.FC = () => {

    // const [currPage, setCurrPage] = useState(0);
    // const [list, setList] = useState<PokemonDetailsItem[]>([]);
    // const [isLoading, setIsLoading] = useState(true);

    const {currPage, setCurrPage, list, setList, isLoading, setIsLoading} = useContext(PokeListContext)!;

    const scrollRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        return () => {
            setCurrPage(0);
            setList([]);
        }
    }, [])

    useEffect(() => {
        async function fetchPage(currPage: number) {
            setIsLoading(true);
            const pokemonPage = await fetchPokemonPage(currPage.toString());
            setList((prevList) => {
                return prevList.concat(pokemonPage.list);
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
            if (entry.isIntersecting) {
                setCurrPage((prevPage) => {
                    return prevPage + 1;
                })
            }
        })

        observer.observe(scrollRef.current!);

        return () => observer.disconnect()

    }, [isLoading])

    return (
        <>
            <div className="gridWrapper">
                {list.map(item => <PokemonCard item={item} key={item.name+item.url} />)}
            </div>
            <div className={classes.scrollElem} ref={scrollRef}>
            </div>
            {   
                <ClipLoader
                    color="#172c9c"
                    loading={isLoading}
                    size={"10vw"}
                />
            }
            <span className='pageInsights'>
                Showing {list.length} Pokemon
            </span>
        </>
    )
}

export default InfiniteList;