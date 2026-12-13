import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="container">
      <h1>Hello World! 👋</h1>

      <p>Welcome to my first React website.</p>

      <Link to="/about" className="button">
        Go to About Page →
      </Link>
    </div>
  )
}

export default Home