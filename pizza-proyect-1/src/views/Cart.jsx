import { Link } from 'react-router-dom'
import { formatNumber } from '../utils/formatPrice'
import { useContext } from 'react';
import { UserContext } from '../context/UserContext';

export function Cart() {
  const { token } = useContext(UserContext);

  return (
    <main className="container py-4">
      <h1>Carrito</h1>
      <p>¡Añade una pizza al carrito!</p>
      <p>{token ? 'Puedes pagar cuando tengas productos en el carrito.' : 'Debes iniciar sesión para pagar.'}</p>
    </main>
  )
}

export function CardPizza({ id, name, price, ingredients, img }) {
  const { token } = useContext(UserContext);

  return (
    <div className="card h-100 shadow-sm">
      <img src={img} className="card-img-top" alt={name} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{name}</h5>
        <div className="text-center text-muted mb-2">Ingredientes:</div>
        <p className="text-muted small mb-4">🍕 {ingredients.join(', ')}</p>
        <div className="mt-auto">
          <h4 className="fw-bold">Precio: ${formatNumber(price)}</h4>
          <div className="d-flex justify-content-between gap-2 mt-3">
            <Link to={`/pizza/${id}`} className="btn btn-outline-secondary flex-grow-1 text-center">Ver Más 👀</Link>

            <button
              type="button"
              className="btn btn-dark flex-grow-1"
              disabled={!token}
            >
              Pagar 🛒
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}




