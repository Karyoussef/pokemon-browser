import Skeleton from "react-loading-skeleton";
import 'react-loading-skeleton/dist/skeleton.css';
import classes from './CardSkeleton.module.css';


const CardSkeleton: React.FC = () => {
    return (
        <div className={classes.cardSkeletonWrapper}>
            <Skeleton height={200} width={200} className={classes.skeletonItem} />
            <Skeleton height={20} width={200} className={classes.skeletonItem} />
        </div>
    )
}

export default CardSkeleton;