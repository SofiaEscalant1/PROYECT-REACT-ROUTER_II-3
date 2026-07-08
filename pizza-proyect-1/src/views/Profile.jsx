import { useContext } from 'react';
import { UserContext } from '../context/UserContext';

export function Profile() {
  const { logout, user } = useContext(UserContext);

  const handleLogout = () => {
    logout();
  };

  return (
    <main className="container py-4">
      <h1>Perfil</h1>
      <p>
        Nombre: <strong>{user?.name || 'Invitado'}</strong>
      </p>
      <p>
        Email del usuario: <strong>{user?.email || 'No disponible'}</strong>
      </p>
      <button type="button" onClick={handleLogout}>
        Cerrar sesión
      </button>
    </main>
  );
}
