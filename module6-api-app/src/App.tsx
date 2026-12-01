import { useEffect, useState } from "react";
import UserCard from "./components/UserCard";
import "./App.css";

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
}

const API_URL = "https://jsonplaceholder.typicode.com/users";

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadUsers() {
      try {
        const response = await fetch(API_URL);

        // fetch only rejects on network failure; treat HTTP errors (404, 500) as failures too
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data: User[] = await response.json();
        setUsers(data);
      } catch {
        setError("Unable to load users.");
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []); // empty dependency array: run once when the component mounts

  if (loading) {
    return <p className="status">Loading users...</p>;
  }

  if (error) {
    return <p className="status error">{error}</p>;
  }

  return (
    <div className="container">
      <h1>User Directory</h1>
      <h2>Total Users: {users.length}</h2>

      {users.map((user) => (
        <UserCard
          key={user.id}
          name={user.name}
          username={user.username}
          email={user.email}
          phone={user.phone}
          website={user.website}
        />
      ))}
    </div>
  );
}

export default App;
