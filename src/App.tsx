
import { RouterProvider } from 'react-router-dom';
import routes from './routes/routes';
import PokeListProvider from './Contexts/PokeListProvider';

function App() {
    return (
      <PokeListProvider>
        <RouterProvider router={routes} />
      </PokeListProvider>
    );
}

export default App;
