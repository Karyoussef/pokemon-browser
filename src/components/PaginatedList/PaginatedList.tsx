import { Suspense } from "react";
import { Await, useLoaderData, useSearchParams } from "react-router-dom";
import { PokemonDetailsItem, PokemonPageObj } from "../../models/pokemonModels";
import PokemonCard from "../PokemonCard/PokemonCard";
import classes from './PaginatedList.module.css';
import CardSkeleton from "../CardSkeleton/CardSkeleton";
import PaginationControls from "../PaginationControls/PaginationControls";

const PaginatedList: React.FC = () => {

    const { list } = useLoaderData<{ list: PokemonPageObj }>();

    const [searchParams, setSearchParams] = useSearchParams();

    function renderCardSkeletonList() {

        return (
            <div className="gridWrapper">
                {Array.from({ length: 20 }).map((_, index) => (
                    <CardSkeleton key={index} />
                ))}
            </div>
        )
    }

    return (
        <>
            <Suspense key={`${searchParams.get("page")}`} fallback={renderCardSkeletonList()}>
                <Await resolve={list}>
                    {(loadedList) => (
                        <>
                            <div className="gridWrapper">
                                {loadedList.list.map(item => <PokemonCard item={item} key={item.name} />)}
                            </div>
                            <PaginationControls count={loadedList.count} />
                        </>
                    )}
                </Await>
            </Suspense>
        </>

    )
}

export default PaginatedList;