import "./Navbar.css"
import { Link } from 'react-router-dom'
function Navbar() {
    return (
        <div id='navbar'>
            <h2>portfolio</h2>
            <div id='nav_links'>
                <Link to="/counter">Counter</Link>
                <Link to="/bgchanger">BgChanger</Link>
                <Link to="/inputHandler">InputHandler</Link>

            </div></div>
    )
}
export default Navbar