import { useEffect, useState } from "react";
import UserCard from "../components/UserCard";
import SearchBar from "../components/SearchBar";
import type { User } from "../types/User";

const API_URL = "https://jsonplaceholder.typicode.com/users";

function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedCity, setSelectedCity] = useState<string>("");

  useEffect(() => {
    const fetchUsers = async (): Promise<void> => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data: User[] = await response.json();

        setUsers(data);
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Something went wrong");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const cities: string[] = Array.from(
    new Set(users.map((user) => user.address.city))
  );

  const filteredUsers: User[] = users.filter((user) => {
    const matchesName = user.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCity =
      selectedCity === "" || user.address.city === selectedCity;

    return matchesName && matchesCity;
  });

  if (loading) {
    return (
      <div className="status-container">
        <div className="loader"></div>
        <h2>Loading users...</h2>
        <p>Please wait while we fetch the users.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="status-container error-container">
        <div className="error-icon">⚠️</div>

        <h2>Something went wrong</h2>

        <p>{error}</p>

        <button onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>User Directory</h1>

          <p>
            Browse and search users fetched from the API.
          </p>
        </div>

        <div className="header-badge">
          {users.length} Users
        </div>
      </div>

      <SearchBar
        searchTerm={searchTerm}
        selectedCity={selectedCity}
        cities={cities}
        onSearchChange={setSearchTerm}
        onCityChange={setSelectedCity}
      />

      <div className="results-info">
        <span>
          Showing <strong>{filteredUsers.length}</strong> of{" "}
          <strong>{users.length}</strong> users
        </span>
      </div>

      {filteredUsers.length === 0 ? (
        <div className="status-container">
          <div className="empty-icon">🔎</div>

          <h2>No Users Found</h2>

          <p>
            Try changing your search or city filter.
          </p>
        </div>
      ) : (
        <div className="users-grid">
          {filteredUsers.map((user) => (
            <UserCard
              key={user.id}
              user={user}
            />
          ))}
        </div>
      )}
      
    </div>
  );
}

export default Users;