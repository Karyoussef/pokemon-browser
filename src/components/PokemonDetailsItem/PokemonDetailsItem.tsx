import classes from './PokemonDetailsItem.module.css';
import { useLoaderData, Await } from 'react-router-dom';
import { Suspense } from 'react';
import { PokemonDetailsItem as PokemonDetailsObj } from '../../models/pokemonModels';
import StatsBar from '../StatsBar/StatsBar';
import PokeDimensions from '../PokeDimensions/PokeDimensions';
import AbilityItem from '../AbilityItem/AbilityItem';
import { ClipLoader } from "react-spinners";


const PokemonDetailsItem: React.FC = () => {

    const { item } = useLoaderData<{ item: PokemonDetailsObj }>();

    return (
        <Suspense fallback={ 
            <ClipLoader
                color="#172c9c"
                size={"10vw"}
            />
        }>
            <Await resolve={item}>
                {(loadedItem) => (
                    <div className={classes.itemWrapper}>
                        <div className={classes.titleWrapper}>
                            {loadedItem.name}
                        </div>
                        <div className={classes.detailsWrapper}>
                            <div className={classes.appearanceDetails}>
                                <div className={classes.spriteWrapper}>
                                    <img className={classes.pokeSprite} src={loadedItem.sprite} alt={loadedItem.name} />
                                </div>
                                <div className={classes.typesList}>
                                    {loadedItem.types.map(type => <div key={type} className={classes.typeItem}>{type}</div>)}
                                </div>
                                <div className={classes.dimensionsWrapper}>
                                    <PokeDimensions title='Height' value={loadedItem.height.toString()} unit='m' />
                                    <PokeDimensions title='Weight' value={loadedItem.weight.toString()} unit='Kg' />
                                </div>
                            </div>
                            <div className={classes.abilitiesDetails}>
                                <h5 className={classes.statsTitle}>
                                    Base Stats
                                </h5>
                                {
                                    loadedItem.stats.map(stat => <StatsBar key={stat.name} item={stat} />)
                                }
                                <h5 className={classes.statsTitle}>
                                    Abilities
                                </h5>
                                {
                                    loadedItem.abilities.map(ability => <AbilityItem key={ability.name} ability={ability} />)
                                }
                                <h5 className={classes.statsTitle}>
                                    Base Experience
                                </h5>
                                <div className={classes.baseExperience}>
                                    {loadedItem.baseExperience} XP
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </Await>
        </Suspense>

    )
}

export default PokemonDetailsItem;