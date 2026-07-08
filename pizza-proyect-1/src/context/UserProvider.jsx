import { useState } from "react";
import { UserContext } from "./UserContext";

const UserProvider = ({ children }) => {
  const [token, setToken] = useState(true);

  const logout = () => {
    setToken(false);
  };

  const [user, setUser] = useState(null);

  return (
    <UserContext.Provider value={{ token, logout, user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;