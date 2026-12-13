import { useDispatch, useSelector } from 'react-redux';
import { changeQty, clear, remove } from '../cart/redux';
export default function Cart() {
  const item = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  return (
    <div>
      <h2>козина</h2>
      <ul>
        {item.map((p) => (
          <li key={p.id}>
            {p.title} - {p.price} - {p.qty} $
            <button
              onClick={() => dispatch(changeQty({ id: p.id, delta: -1 }))}>
              -
            </button>
            <button onClick={() => dispatch(changeQty({ id: p.id, delta: 1 }))}>
              +
            </button>
            <button onClick={() => dispatch(remove(p.id))}>delete</button>
          </li>
        ))}
      </ul>
      <p>
        Итого:
        {item.reduce((acc, i) => {
          return acc + i.price * i.qty;
        }, 0)}
      </p>
      <button onClick={() => dispatch(clear())}>Clear</button>
    </div>
  );
}
