import { useState } from "react";

// Custom hook: encapsulates auth logic
export default function useAuth() {
  const [user, setUser] = useState(null);

  const login = (name) => setUser({ name });
  const logout = () => setUser(null);

  return { user, login, logout };
}
