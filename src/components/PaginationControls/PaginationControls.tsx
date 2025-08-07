import { PokemonDetailsItem } from '../../models/pokemonModels';
import classes from './PaginationControls.module.css';
import { useLoaderData, useSearchParams } from 'react-router-dom';
import { Stack, Pagination } from '@mui/material';

const PaginationControls: React.FC<{ count: number }> = ({ count }) => {

    const [searchParams, setSearchParams] = useSearchParams();

    const pages = Math.ceil(count! / parseInt(process.env.REACT_APP_PAGE_LIMIT!));


    let activePage = 1;

    if (searchParams.has("page")) {
        activePage = parseInt(searchParams.get("page")!) + 1;
    }

    const handleChangePage = (event: React.ChangeEvent<unknown>, value: number) => {
        const newPage = value - 1;
        const newParams = new URLSearchParams(searchParams);
        newParams.set('page', newPage.toString());
        setSearchParams(newParams);
    };

    return (
        <>
            <Stack className={classes.paginationWrapper} spacing={2}>
                <Pagination page={activePage} count={pages} variant="outlined" shape="rounded" className={classes.customPagination} onChange={handleChangePage} />
            </Stack>
            <span className='pageInsights'>
                page {activePage} of {pages} ({process.env.REACT_APP_PAGE_LIMIT} Pokemon shown)
            </span>
        </>

    )
}

export default PaginationControls;