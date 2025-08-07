import { PokemonDetailsItem } from '../../models/pokemonModels';
import classes from './StatsBar.module.css'

const statsDictionary: Record<string, string>  = {
    hp: "HP",
    attack: "Attack",
    defense: "Defense",
    ["special-attack"]: "Sp. Attack",
    ["special-defense"]: "Sp. Defense",
    ["speed"]: "Speed"
}


const StatsBar: React.FC<{item: {name: string, baseStat: string}}> = ({ item }) => {

    const max = 255;
    const percent = (parseInt(item.baseStat) / max) * 100;

    return (
        <div className={classes.barWrapper}>
            <div className={classes.attributeNumbers}>
                <span className={classes.statLabel}>
                {statsDictionary[item.name]}
                </span>
                <span className={classes.statValue}>
                {item.baseStat}
                </span>
                
            </div>
            <progress value={percent} max={100} className={classes.statBar}></progress>
        </div>
    )
}


export default StatsBar;