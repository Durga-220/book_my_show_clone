import React from 'react';
import axios from 'axios';
import { useState,useEffect } from 'react';
import StremCarousel from './StremCarousel';
import CardCarousel from './CardCarousel';
import {Link} from 'react-router-dom';

export default function Stream() {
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
        <StremCarousel/>
        <div className='container row  mx-auto mt-5'>
            <h4 className=' fw-bold fs-3'>Premiere of the week</h4>
            {users.map(({ id, original_title, poster_path, release_date }) => (
                <div className='col mt-2' key={id}>
                    <Link to="cardopened"> 
                    <img className='card-img-top rounded-3' style={{ width: "200px"}} src={poster_path}/>
                    </Link>
                    <h3>{original_title}</h3>
                    <p>{release_date}</p>
                </div>
            ))}
        </div>
        <div className='container mt-5'>
            <h4 className='mx-4 fw-bold fs-3'>New on Stream</h4>
            <CardCarousel/>    
        </div>

        <div className='container mt-5'>
            <h4 className='mx-4 fw-bold fs-3'>Upcoming Releases</h4>
            <CardCarousel/>
        </div>
        <div className='container mt-5'>
            <h4 className='mx-4 fw-bold fs-3'>Top TV shows</h4>
            <CardCarousel/>
        </div>
        <div className='container mt-5'>
            <h4 className='mx-4 fw-bold fs-3'>Endeavour</h4>
            <CardCarousel/>
        </div>
        <div className='container mt-5'>
            <h4 className='mx-4 fw-bold fs-3'>Korean Cinema</h4>
            <CardCarousel/>
        </div>
        <div className='container mt-5'>
            <h4 className='mx-4 fw-bold fs-3'>Top Regional Cinema</h4>
            <CardCarousel/>
        </div>
        <div className='container mt-5'>
            <h4 className='mx-4 fw-bold fs-3'>Top Movies in Hindi,Tamil and Telugu</h4>
            <CardCarousel/>
        </div>
        <div className='container mt-5'>
            <h4 className='mx-4 fw-bold fs-3'>Free Movies for You</h4>
            <CardCarousel/>
        </div>
    </>
  )
    
}
