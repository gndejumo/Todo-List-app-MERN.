import React from 'react';
import {Link} from 'react-router-dom';
import logo from '../assets/logo.webp'


function Navbar () {
    return (
        <header>
        <nav>
            <div className='logo__wrapper'>
            <img src={logo} alt='logo'/>
            </div>
            <ul>
                <li><Link to="/" className= {active==='home' && 'activeNav'}>Home</Link></li>
                <li><Link to="/login">Login</Link></li>
                <li><Link to="/register">Register</Link></li>
            </ul>
        </nav>
        </header>
    )
}

export default Navbar;