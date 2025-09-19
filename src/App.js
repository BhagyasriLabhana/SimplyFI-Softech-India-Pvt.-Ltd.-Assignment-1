import { useEffect, useState } from 'react';
import './App.css';

function UserCard({ user }) {
  const [imageError, setImageError] = useState(false);
  // Updated to DiceBear v7 API
  const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(user.username)}&mood=happy`;
  const address = `${user.address.street}, ${user.address.suite}, ${user.address.city}, ${user.address.zipcode}`;
  return (
    <div className="card mb-4 shadow-sm user-card">
      <div className="card-body">
        <div className="row align-items-center">
          <div className="col-auto">
            {!imageError ? (
              <img
                src={avatarUrl}
                alt={`${user.name} avatar`}
                className="rounded-circle border"
                onError={() => setImageError(true)}
              />
            ) : (
              <div
                className="rounded-circle border d-flex align-items-center justify-content-center bg-light text-secondary"
                style={{ width: 100, height: 100 }}
                aria-label={`${user.name} initials`}
              >
                {user.name
                  .split(' ')
                  .map((p) => p[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
            )}
          </div>
          <div className="col">
            <h5 className="card-title mb-1">{user.name}</h5>
            <p className="mb-1"><strong>Username:</strong> {user.username}</p>
            <p className="mb-1"><strong>Email:</strong> {user.email}</p>
            <p className="mb-1"><strong>Phone:</strong> {user.phone}</p>
            <p className="mb-1"><strong>Address:</strong> {address}</p>
            <p className="mb-1"><strong>Website:</strong> <a href={`http://${user.website}`} target="_blank" rel="noreferrer">{user.website}</a></p>
            <p className="mb-0"><strong>Company:</strong> {user.company.name}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchUsers() {
      try {
        setLoading(true);
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!res.ok) throw new Error('Failed to fetch users');
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        setError(err.message || 'Error fetching users');
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);

  return (
    <div className="container py-4">
      <h2 className="page-title mb-4">Users</h2>
      {loading && (
        <div className="d-flex justify-content-center">
          <div className="sk-three-bounce">
            <div className="sk-child sk-bounce1"></div>
            <div className="sk-child sk-bounce2"></div>
            <div className="sk-child sk-bounce3"></div>
          </div>
        </div>
      )}
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      {!loading && !error && (
        <div className="row">
          {users.map((user) => (
            <div className="col-md-6" key={user.id}>
              <UserCard user={user} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
