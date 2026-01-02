import React from 'react'
import { NavLink } from 'react-router-dom'
const Navbar = () => {
    return(
        <>
        <div>
            <nav>
                <NavLink className={(e)=>{return e.isActive?"red":""}} to="/Address"><li>Address</li></NavLink>
                <NavLink className={(e)=>{return e.isActive?"red":""}} to="/"><li>Login </li></NavLink>
            </nav>
        </div>
        </>
    )
}
export default  Navbar