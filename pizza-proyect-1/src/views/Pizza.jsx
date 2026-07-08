import { useParams } from 'react-router-dom';
import pizzas from '../data/pizzas';
import { formatNumber } from '../utils/formatPrice';


export function Pizza() {
  const { id } = useParams()
  const pizza = pizzas.find((item) => item.id === id)


  if (!pizza) {
    return (
      <main className="container py-4">
        <h1>Pizza no encontrada</h1>
        <p>La pizza con ID «{id}» no existe.</p>
      </main>
    )
  }

  return (
    <main className="container py-4">
      <h1>{pizza.name}</h1>
      <div className="card shadow-sm">
        <img src={pizza.img} className="card-img-top" alt={pizza.name} />
        <div className="card-body">
          <h4 className="card-title">Precio: ${formatNumber(pizza.price)}</h4>
          <p className="text-muted">Ingredientes: {pizza.ingredients.join(', ')}</p>
        </div>
      </div>
    </main>
  )
}

