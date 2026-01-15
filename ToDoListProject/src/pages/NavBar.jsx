import { Link } from "react-router-dom";

function NavBar() {
    return(
        <>
            <nav className="navbar">
                <div className="links">
                    <Link to={"/"} className="navlink">ToDo</Link>
                    <Link to={"/Home"} className = "navlink">Home</Link>
                </div>
            </nav>
        </>
    )
}
export default NavBar