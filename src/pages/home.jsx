import {Link} from 'react-router'

function Home() {
  return(
    <div className="container">
        <Link to="/about">Go to About</Link>
        <h1>Home Page</h1>
    </div>
  )
}