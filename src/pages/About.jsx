import { Link } from 'react-router-dom'

function About() {
  return (
    <div className="container">
      <h1>About This Project</h1>

      <p>This is my second React page!</p>

      <Link to="/" className="button">
        ← Back to Home
      </Link>
    </div>
  )
}

export default About