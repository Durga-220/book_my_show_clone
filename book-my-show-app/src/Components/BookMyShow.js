import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import Carousel from "./TempCarousel";
import CardCarousel from "./CardCarousel";
import {Link} from 'react-router-dom';

export default function BookMyShow() {
  const [users, setUsers] = useState([]);
  // const [loading,setLoading] = useState(true);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://jsonfakery.com/movies/random/5"
        );
        // console.log(response.data);
        setUsers(response.data);
      } catch (error) {
        console.log("error in the code please check it once" + error);
      }
      // finally {
      //   setLoading(false);
      // }
    };

    fetchData();
  }, []);
  return (
    <>
      <Carousel />

      <div className="container-sm bg-light w-78">
        <h3 className="mt-4">Recommended Movies</h3>

        <div className="container mt-1">
          <div className="row">
            {users.map(({ id, original_title, poster_path, release_date }) => (
              <div className="col mt-4 " key={id}>
                <Link to="cardopened"> 
                <img
                  src={poster_path}
                  className="card-img-top rounded-4 "
                  style={{ width: "230px" }}
                />
                </Link>
                <h5 className="card-title">{original_title}</h5>
                <p className="card-text">{release_date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="container d-block w-78 mt-4">
        <img
          className="w-100 rounded-2"
          src="https://assets-in.bmscdn.com/discovery-catalog/collections/tr:w-1440,h-120/stream-leadin-web-collection-202210241242.png"
        />
      </div>

      <div className="container mt-5">
        <h4 className="mx-4 fw-bold fs-3">The Best Of Live Events</h4>
        <CardCarousel />
      </div>

      <div className="container-fluid bg-dark pt-2">
        <div className="container row mx-auto mt-5">
          <h4 className=" fw-bold fs-3 text-light ">Premiere of the week</h4>
          <p className="text-light">Brand new releases every day</p>
          {users.map(({ id, original_title, poster_path, release_date }) => (
            <div className="col" key={id}>
              <Link to="cardopened"> 
              <img
                className="card-img-top rounded-3"
                style={{ width: "200px" }}
                src={poster_path}
                />
                </Link>
              <h3 className="text-light fs-5">{original_title}</h3>
              <p className="text-light">{release_date}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="container mt-5">
        <h4 className="mx-4 fw-bold fs-3">Your music studio</h4>
        <CardCarousel />
      </div>
      <div className="container-fluid pt-3 bg-light">
        <div className="container mt-5 ">
          <h4 className="mx-4 fw-bold fs-3">Outdoor Events</h4>
          <CardCarousel />
        </div>
      </div>
      <div className='container mt-5'>
          <h4 className='mx-4 fw-bold fs-3'>Laugher Theraphy</h4>
          <CardCarousel/>    
      </div>
       <div className='container mt-5'>
          <h4 className='mx-4 fw-bold fs-3'>Popular Events</h4>
          <CardCarousel/>    
      </div>
       <div className='container mt-5'>
          <h4 className='mx-4 fw-bold fs-3'>The Latest Plays</h4>
          <CardCarousel/>    
      </div>
       <div className='container mt-5'>
          <h4 className='mx-4 fw-bold fs-3'>Top Games and Sports Events</h4>
          <CardCarousel/>    
      </div>
       <div className='container mt-5'>
          <h4 className='mx-4 fw-bold fs-3'>Explore Fun Activities</h4>
          <CardCarousel/>    
      </div>
    </>
  );
}
