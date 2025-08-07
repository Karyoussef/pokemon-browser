
import classes from './PokeDimensions.module.css'

const PokeDimensions: React.FC<{title: string, value: string, unit: string}> = ({title, value, unit}) => {
    return (
        <div className={classes.dimItem}>
            <div className={classes.dimTitle}>
                {title}
            </div>
            <div className={classes.dimValue}>
                {value} {unit}
            </div>
        </div>
    )
}

export default PokeDimensions;