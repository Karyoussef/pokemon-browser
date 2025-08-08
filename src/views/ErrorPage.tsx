import { useRouteError, isRouteErrorResponse } from "react-router-dom";
import classes from './ErrorPage.module.css'

const ErrorPage: React.FC = () => {

    const error = useRouteError();

    let message = "Something Went Wrong!";
    let canRetry = true;
    

    if (isRouteErrorResponse(error)) {
        if (error.status === 404) {
            message = "The page you’re looking for doesn’t exist.";
            canRetry = false;
        } else {
            message = error.data;
        }
    } else if (error instanceof Error) {
        if (error.name === "CustomError") {
            message = JSON.parse(error.message).data;
        } else {
            message = "Sorry, We are experiecing some technical issues, Please try again in a moment or click the button below to retry.";
        }
    }


    return (
        <div className={`page-wrapper ${classes.errorPage}`}>
            <div className={classes.errorContent}>
                <h1 className={classes.errorTitle}>
                    {message}
                </h1>
                {canRetry && <button onClick={() => window.location.reload()} className={classes.retryButton}>Retry</button>}
            </div>

        </div>
    )
}

export default ErrorPage;