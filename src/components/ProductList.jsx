import { useDispatch } from 'react-redux';
import { add } from '../cart/redux';
import { products } from '../data/data';
export default function ProductList() {
  const dispatch = useDispatch();
  return (
    <ul>
      {products.map((p) => (
        <li key={p.id}>
          {p.title} - {p.price} - {p.qty}
          <button onClick={() => dispatch(add(p))}>В корзину</button>
        </li>
      ))}
    </ul>
  );
}
