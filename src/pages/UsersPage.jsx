import { useMemo, useState } from 'react';
import UserCard from '../components/UserCard/UserCard';
import { useUserContext } from '../context/UserContext';
import useDebounce from '../hooks/useDebounce';

function UsersPage() {
  const [search, setSearch] = useState('');
  const { users, loading, error } = useUserContext();
  const debouncedSearch = useDebounce(search, 400);

  const filteredUsers = useMemo(() => {
    const normalizedSearch = debouncedSearch.trim().toLowerCase();

    if (!normalizedSearch) {
      return users;
    }

    return users.filter((user) => {
      const firstName = user.firstName.toLowerCase();
      const lastName = user.lastName.toLowerCase();

      return (
        firstName.includes(normalizedSearch) ||
        lastName.includes(normalizedSearch)
      );
    });
  }, [users, debouncedSearch]);

  return (
    <main className="users-page">
      <div className="users-page__container">
        <h1 className="users-page__title">Users Directory</h1>
        <p className="users-page__subtitle">
          Поиск по имени и фамилии
        </p>

        <div className="users-page__toolbar">
          <input
            className="users-page__search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Введите имя или фамилию"
            type="text"
          />
        </div>

        {loading && <div className="users-page__status">Loading users...</div>}

        {!loading && error && (
          <div className="users-page__status users-page__status--error">
            Error: {error}
          </div>
        )}

        {!loading && !error && users.length === 0 && (
          <div className="users-page__status">No users available.</div>
        )}

        {!loading && !error && users.length > 0 && filteredUsers.length === 0 && (
          <div className="users-page__status">No users found by your query.</div>
        )}

        {!loading && !error && filteredUsers.length > 0 && (
          <section className="users-page__list" aria-label="Users list">
            {filteredUsers.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </section>
        )}
      </div>
    </main>
  );
}

export default UsersPage;
