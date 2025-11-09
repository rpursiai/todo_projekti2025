import { useUser } from '../context/useUser'

export default function Header() {
  const { user, logOut } = useUser()

  const isLoggedIn = user && user.token

  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem 2rem',
      borderBottom: '1px solid #ccc',
      backgroundColor: '#242424'
    }}>
      <h2>Todo App</h2>
      {isLoggedIn && (
        <button
          onClick={logOut}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#e53935',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          Log out
        </button>
      )}
    </header>
  )
}
