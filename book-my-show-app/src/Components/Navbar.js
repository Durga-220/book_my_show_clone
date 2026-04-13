import React from 'react'
import {Link} from 'react-router-dom';
export default function Navbar() {
  return (
    <>
    <div>
     <nav class="navbar navbar-expand-lg bg-light px-3">
  <div class="container-fluid d-flex justify-content-around align-items-center">

    
    <div class="d-flex align-items-center ">

      <Link to="">
          <a class="navbar-brand fw-bold " href="#"><img className='logo' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS18RQUsJ4wzKIMUWP5Pm45Jf4YVHthUW8Bw4PdQ6N0p9LNPeCylR7MGx_titZXha7c5A&usqp=CAU"/></a>
      </Link>     
      <form class="d-flex ms-3">
        <input class="form-control form-control-lg me-4 w-80" type="search" placeholder="Search" aria-label="Search"/>
      </form>
    </div>

  
    <ul class="navbar-nav d-flex flex-row">
      <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Hyderabad
          </a>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="#">Bengaluru</a></li>
            <li><a class="dropdown-item" href="#"> Vijayawada</a></li>
            <li><hr class="dropdown-divider"/></li>
            <li><a class="dropdown-item" href="#">Eluru</a></li>
          </ul>
        </li>
        <li>
        <Link to="login">
          <button class="btn btn-danger" type="submit">sign in</button>
        </Link>
        </li>
        <li><i class="ri-menu-line btn "></i></li>
      
    </ul>
  </div>
</nav>
    </div>


<nav className="navbar navbar-expand-lg navbar-dark bg-light px-3 ">
  <div className="container-fluid d-flex  justify-content-evenly align-items-center">
    
    <div className="d-flex align-items-center">
     
      <ul className="navbar-nav d-flex flex-row">
        
       <li className="nav-item mx-2">
              <Link className="nav-link text-dark" to="/movies">Movies</Link>
        </li>
        
       <li className="nav-item mx-2">
              <Link className="nav-link text-dark" to="/stream">Stream</Link>
        </li>
        
       <li className="nav-item mx-2">
              <Link className="nav-link text-dark" to="/events">Events</Link>
        </li>
        
       <li className="nav-item mx-2">
              <Link className="nav-link text-dark" to="/plays">Plays</Link>
        </li>
        
       <li className="nav-item mx-2">
              <Link className="nav-link text-dark" to="/sports">Sports</Link>
        </li>
       <li className="nav-item mx-2">
              <Link className="nav-link text-dark" to="/activities">Activities</Link>
        </li>
        
        
      </ul>
    </div>

   
    <div>
      <ul className="navbar-nav d-flex flex-row">
        <li className="nav-item mx-2">
              <Link className="nav-link text-dark" to="/listyourshow">ListYourShow</Link>
        </li>
        
       <li className="nav-item mx-2">
              <Link className="nav-link text-dark" to="/carporates">Carporates</Link>
        </li>
        
       <li className="nav-item mx-2">
              <Link className="nav-link text-dark" to="/offers">Offers</Link>
        </li>
       <li className="nav-item mx-2">
              <Link className="nav-link text-dark" to="/giftcards">Gift Cards</Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
</>
  )
}
