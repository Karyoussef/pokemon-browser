import Skeleton from "react-loading-skeleton";
import 'react-loading-skeleton/dist/skeleton.css';
import classes from './CardSkeleton.module.css';


const CardSkeleton: React.FC = () => {
    return (
        <div className={classes.cardSkeletonWrapper}>
            <Skeleton height={150} width={150} className={`${classes.skeletonItemBg} ${classes.skeletonItem}`} />
            <Skeleton height={20} width={150} className={`${classes.skeletonItemBg}`} />
            <Skeleton height={100} width={100} className={`${classes.skeletonItemSm} ${classes.skeletonItem}`} />
            <Skeleton height={20} width={100} className={`${classes.skeletonItemSm}`} />
        </div>
    )
}

export default CardSkeleton;