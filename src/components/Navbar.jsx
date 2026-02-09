import { NavLink } from "react-router-dom";

function Navbar() {

    return <div id="navbar">


        
        <br />
        <br />
        <nav id="navbar">

            <NavLink className="link" to="/">home</NavLink>
            <br />
            <NavLink className="link" to="/chi-siamo">chi siamo</NavLink>
            <br />
            <NavLink className="link" to="/prodotti">prodotti</NavLink>
            <br />
            <br />
        </nav>
    </div>

}
export default Navbar