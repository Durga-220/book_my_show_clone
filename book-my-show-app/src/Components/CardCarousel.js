import React from 'react'
import { useState, useEffect } from "react";
import axios from "axios";
import {Link} from 'react-router-dom';

export default function CardCarousel() {
    const [users,setUsers] = useState([]);
    (useEffect(() => {
        const fetchData = async () => {
            try {
              const response = await axios.get("https://jsonfakery.com/movies/random/5");
            // console.log(response.data);
            setUsers(response.data);
            } catch(error) {
              console.log("error in the code please check it once" + error);
            } 
            // finally {
            //   setLoading(false);
            // }
        }

        fetchData();
    },[]));
  return (
    <>
    

    <div id="carouselExampleControlsNoTouching" class="carousel slide" data-bs-touch="false">
  <div class="carousel-inner">
    <div class="carousel-item active">
      <div className='container row  mx-auto mt-3'>
            {users.map(({ id, original_title, poster_path, release_date }) => (
              
                  <div className='col ' key={id}>
                    <Link to="cardopened"> 
                    <img className='card-img-top rounded-3' style={{ width: "205px"}} src={poster_path}/>
                    </Link>
                    <h3 className='fs-5'>{original_title}</h3>
                    <p>{release_date}</p>
                </div>
                
            ))}
        </div>   
    </div>
    <div class="carousel-item">
      <div className='container row  mx-auto mt-3'>
            {users.map(({ id, original_title, poster_path, release_date }) => (
              <div className='col ' key={id}>
                    <Link to="cardopened">
                    <img className='card-img-top rounded-3' style={{ width: "205px"}} src={poster_path}/>
                </Link>
                    <h3 className='fs-5'>{original_title}</h3>
                    <p>{release_date}</p>
                </div>
            ))}
        </div>   
    </div>
    
  </div>
  <button class="carousel-control-prev " type="button" data-bs-target="#carouselExampleControlsNoTouching" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleControlsNoTouching" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
</>

  )
}
