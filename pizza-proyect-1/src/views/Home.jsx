import { Header } from '../Components/Header'
import { CardPizza } from './Cart'
import pizzas from '../data/pizzas'

export function Home() {
  return (
    <section className="home-page">
      <Header />
      <div className="container py-4">
        <div className="row g-4">
          {pizzas.map((pizza) => (
            <div className="col-12 col-md-6 col-lg-4" key={pizza.id}>
              <CardPizza {...pizza} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
