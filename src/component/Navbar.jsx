import { Link } from "react-router"
    
function Navbar() {
    return (
        <ul class="nav">
        <li class="nav-item">
            <Link class="nav-link active" aria-current="page" to="/">Active</Link>
        </li>
        <li class="nav-item">
            <Link class="nav-link" to="/about">About</Link>
        </li>
        <li class="nav-item">
            <a class="nav-link" href="#">Link</a>
        </li>
        <li class="nav-item">
            <a class="nav-link disabled" href="#" tabindex="-1" aria-disabled="true">Disabled</a>
        </li>
        </ul>
    )
}

export default Navbar