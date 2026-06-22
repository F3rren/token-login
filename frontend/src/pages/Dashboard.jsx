import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch, removeToken } from '../api/auth';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  const navigate = useNavigate();
  const [me, setMe] = useState(null);
  const [users, setUsers] = useState([]);

  const isAdmin = me?.roles?.includes('ROLE_ADMIN');

  useEffect(() => {
    apiFetch('/api/users/me')
      .then((res) => {
        if (res.status === 401) { removeToken(); navigate('/login'); return null; }
        return res.json();
      })
      .then((data) => { if (data) setMe(data); });
  }, [navigate]);

  useEffect(() => {
    if (!isAdmin) return;
    apiFetch('/api/users').then((res) => res.json()).then(setUsers);
  }, [isAdmin]);

  const handleDelete = async (id) => {
    if (!confirm('Eliminare questo utente?')) return;
    const res = await apiFetch(`/api/users/${id}`, { method: 'DELETE' });
    if (res.ok) setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const handleLogout = () => { removeToken(); navigate('/login'); };

  if (!me) return <div className={styles.loading}>Caricamento…</div>;

  return (
    <div className={styles.page}>
      <nav className={styles.nav}>
        <span className={styles.brand}>Token Login</span>
        <div className={styles.navRight}>
          <span className={styles.navUser}>{me.username}</span>
          <span className={`${styles.badge} ${isAdmin ? styles.admin : styles.user}`}>
            {isAdmin ? 'Admin' : 'User'}
          </span>
          <button className={styles.logoutBtn} onClick={handleLogout}>Esci</button>
        </div>
      </nav>

      <main className={styles.main}>
        <section>
          <h2 className={styles.sectionTitle}>Il mio profilo</h2>
          <div className={styles.card}>
            <div className={styles.profileGrid}>
              <ProfileItem label="Username" value={me.username} />
              <ProfileItem label="Email" value={me.email} />
              <ProfileItem label="Ruoli" value={me.roles?.join(', ')} />
              <ProfileItem label="Stato" value={me.enabled ? 'Attivo' : 'Disabilitato'} />
            </div>
          </div>
        </section>

        {isAdmin && (
          <section>
            <h2 className={styles.sectionTitle}>Gestione utenti</h2>
            <div className={styles.card}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Ruoli</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td>{u.id}</td>
                      <td>{u.username}</td>
                      <td>{u.email}</td>
                      <td>{u.roles?.join(', ')}</td>
                      <td>
                        <button
                          className={styles.deleteBtn}
                          onClick={() => handleDelete(u.id)}
                        >
                          Elimina
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

function ProfileItem({ label, value }) {
  return (
    <div className={styles.profileItem}>
      <span className={styles.profileLabel}>{label}</span>
      <span className={styles.profileValue}>{value ?? '—'}</span>
    </div>
  );
}
