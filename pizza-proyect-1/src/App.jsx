import './App.css';
import { Navbar } from './Components/Navbar';
import { Footer } from './Components/Footer';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';

import { Home } from './views/Home';
import { Register } from './views/Register';
import { Login } from './views/Login';
import { Cart } from './views/Cart';
import { Pizza } from './views/Pizza';
import { Profile } from './views/Profile';
import { NotFound } from './views/Notfound';
import { UserContext } from './context/UserContext';

const App = () => {
  const { token } = useContext(UserContext);

  return (
    <div>
      <Navbar />
      <Routes>
        <Route
        path="/"
        element={<Home/>}
        />
        <Route
          path="/register"
          element={token ? <Navigate to="/" replace /> : <Register />}
        />
        <Route
          path="/login"
          element={token ? <Navigate to="/" replace /> : <Login />}
        />
        <Route
          path="/cart"
          element={<Cart />}
        />
          <Route
        path="/pizza/:id"
        element={<Pizza/>}
        />
          <Route
            path="/profile"
            element={token ? <Profile /> : <Navigate to="/login" replace />} // redirige a la pagina de login si el usuario no está autenticado
          />
          <Route
        path="/404"
        element={<NotFound/>}
        />
          <Route
        path="*"
        element={<NotFound/>}
        />
      </Routes>

      <main className="container py-4">
      </main>
      <Footer />
    </div>
  );
};
export default App;
