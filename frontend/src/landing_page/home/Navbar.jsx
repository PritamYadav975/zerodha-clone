import React from 'react';
import { Link } from 'react-router-dom';
function Navbar() {
    return ( 
       
    <nav  class="navbar  sticky-top navbar-expand-lg border-bottom" style={{backgroundColor:'#fff'}}>
    <div  class="container p-2">
        <Link  class="navbar-brand " to="/"><img src="media/logo.svg" alt="Logo" style={{width:'25%'}}/></Link>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNavDropdown">
        <ul class="navbar-nav ">
            <li class="nav-item">
            <Link class="nav-link active" aria-current="page" to="/signup">SignUp</Link>
            </li>

            <li class="nav-item">
            <Link class="nav-link active" aria-current="page" to="/login">LogIn</Link>
            </li>
            <li class="nav-item">
            <Link class="nav-link active" aria-current="page" to="/about">About</Link>
            </li>
            <li class="nav-item">
            <Link class="nav-link active" aria-current="page" to="/products">Products</Link>
            </li>
            <li class="nav-item">
            <Link class="nav-link active" aria-current="page" to="/pricing">Pricing</Link>
            </li>
            <li class="nav-item">
            <Link class="nav-link active" aria-current="page" to="/support">Support</Link>
            </li>
            <li class="nav-item dropdown">
            <a class="nav-link " href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    <i className="fa-solid fa-bars"></i>
            </a>
            <ul class="dropdown-menu">
                <li><a class="dropdown-item" href="#">Contacts</a></li>
                <li><a class="dropdown-item" href="#">Histrory</a></li>
                <li><a class="dropdown-item" href="#">Reviews</a></li>
            </ul>
            </li>
        </ul>
        </div>
    </div>
    </nav>
        
        
     );
}

export default Navbar;