import { Suspense } from "react";
import { Await, useLoaderData } from "react-router-dom";
import { PokemonDetailsItem } from "../../models/pokemonModels";
import PokemonCard from "../PokemonCard/PokemonCard";
import classes from './PaginatedList.module.css';
import CardSkeleton from "../CardSkeleton/CardSkeleton";

const PaginatedList: React.FC = () => {

    const { list } = useLoaderData<{list: PokemonDetailsItem[]}>();        


    function renderCardSkeletonList() {
        
        return (
            <div className={classes.gridWrapper}>
                {Array.from({ length: 20 }).map((_, index) => (
                <CardSkeleton key={index} />
                ))}
            </div>
        )
    }

    return (
        <Suspense fallback={renderCardSkeletonList()}>
            <Await resolve={list}>
                {/* { (loadedList) => loadedList.map(item  => <PokemonCard item={item} key={item.name} />) } */}
                { (loadedList) => (
                    <div className={classes.gridWrapper}>
                        { loadedList.map(item  => <PokemonCard item={item} key={item.name} />) }
                    </div>
                ) }
            </Await>
        </Suspense>
    )
}

export default PaginatedList;