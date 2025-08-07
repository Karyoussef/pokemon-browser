import { Ability } from "../../models/pokemonModels";
import classes from './AbilityItem.module.css'

const AbilityItem: React.FC<{ability: Ability}> = ({ ability }) => {

    return (
        <div className={`${classes.abilityWrapper} `}>
            
            <span className={`${ability.isHidden? classes.abilityHidden : classes.abilityVisible}`}>
                {ability.name}
            </span>
            { ability.isHidden && <span className={classes.hiddenText}>(Hidden)</span> }
        </div>
    )

}

export default AbilityItem;