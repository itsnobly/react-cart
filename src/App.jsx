import { Provider } from 'react-redux';
import Cart from './components/Cart';
import Header from './components/Header';
import ProductList from './components/ProductList';
import { store } from './cart/redux';

export default function App() {
  return (
    <>
      <Provider store={store}>
        <Header />
        <ProductList />
        <Cart />
      </Provider>
    </>
  );
}
