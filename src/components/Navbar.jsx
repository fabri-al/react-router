import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { usePreferences } from "../context/BudgetContext";




function Navbar() {


const { preferences, budgetFilter } = usePreferences();
	
	
    return <div id="navbar">

<button>{budgetFilter()}</button>
        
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