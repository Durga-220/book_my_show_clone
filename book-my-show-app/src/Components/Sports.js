import React,{useState,useEffect} from 'react'
import axios from 'axios';
import {Link} from 'react-router-dom';

export default function Sports() {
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
    <div>
      <img className='rounded-2 w-75 d-block mx-auto'  src="https://assets-in-gm.bmscdn.com/promotions/cms/creatives/1757424412216_web.jpg" />
          <div className="row w-75 mx-auto mt-5">
        <div className="container col-4">
          <h3>Filter</h3>

          <div class="accordion mt-5 mb-5" id="accordionExample">
            <div class="accordion-item">
              <h2 class="accordion-header">
                <button
                  class="accordion-button text-danger"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseOne"
                  aria-expanded="true"
                  aria-controls="collapseOne"
                >
                  Languages
                </button>
              </h2>
              <div
                id="collapseOne"
                class="accordion-collapse collapse show"
                data-bs-parent="#accordionExample"
              >
                <div class="accordion-body">
                  <button className="btn btn-outline-danger m-1 text-xxs">
                    Telugu
                  </button>
                  <button className="btn btn-outline-danger m-1 text-xxs">
                    Telugu
                  </button>
                  <button className="btn btn-outline-danger m-1 text-xxs">
                    Telugu
                  </button>
                  <button className="btn btn-outline-danger m-1 text-xxs">
                    Telugu
                  </button>
                  <button className="btn btn-outline-danger m-1 text-xxs">
                    Telugu
                  </button>
                </div>
              </div>
            </div>
            <div class="accordion-item">
              <h2 class="accordion-header">
                <button
                  class="accordion-button text-danger collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseTwo"
                  aria-expanded="false"
                  aria-controls="collapseTwo"
                >
                  Date
                </button>
              </h2>
              <div
                id="collapseTwo"
                class="accordion-collapse collapse"
                data-bs-parent="#accordionExample"
              >
                <div class="accordion-body">
                  <button className="btn btn-outline-danger m-1">Telugu</button>
                  <button className="btn btn-outline-danger m-1">Telugu</button>
                  <button className="btn btn-outline-danger m-1">Telugu</button>
                  <button className="btn btn-outline-danger m-1">Telugu</button>
                  <button className="btn btn-outline-danger m-1">Telugu</button>
                </div>
              </div>
            </div>
            <div class="accordion-item">
              <h2 class="accordion-header">
                <button
                  class="accordion-button text-danger collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseThree"
                  aria-expanded="false"
                  aria-controls="collapseThree"
                >
                  More Filters
                </button>
              </h2>
              <div
                id="collapseThree"
                class="accordion-collapse collapse"
                data-bs-parent="#accordionExample"
              >
                <div class="accordion-body">
                  <button className="btn btn-outline-danger m-1">Telugu</button>
                  <button className="btn btn-outline-danger m-1">Telugu</button>
                  <button className="btn btn-outline-danger m-1">Telugu</button>
                  <button className="btn btn-outline-danger m-1">Telugu</button>
                  <button className="btn btn-outline-danger m-1">Telugu</button>
                </div>
              </div>
            </div>
            <div class="accordion-item">
              <h2 class="accordion-header">
                <button
                  class="accordion-button text-danger collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseThree"
                  aria-expanded="false"
                  aria-controls="collapseThree"
                >
                  Price
                </button>
              </h2>
              <div
                id="collapseThree"
                class="accordion-collapse collapse"
                data-bs-parent="#accordionExample"
              >
                <div class="accordion-body">
                  <button className="btn btn-outline-danger m-1">Telugu</button>
                  <button className="btn btn-outline-danger m-1">Telugu</button>
                  <button className="btn btn-outline-danger m-1">Telugu</button>
                  <button className="btn btn-outline-danger m-1">Telugu</button>
                  <button className="btn btn-outline-danger m-1">Telugu</button>
                </div>
              </div>
            </div>
            <div class="accordion-item">
              <h2 class="accordion-header">
                <button
                  class="accordion-button text-danger collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseThree"
                  aria-expanded="false"
                  aria-controls="collapseThree"
                >
                  Categories
                </button>
              </h2>
              <div
                id="collapseThree"
                class="accordion-collapse collapse"
                data-bs-parent="#accordionExample"
              >
                <div class="accordion-body">
                  <button className="btn btn-outline-danger m-1">Telugu</button>
                  <button className="btn btn-outline-danger m-1">Telugu</button>
                  <button className="btn btn-outline-danger m-1">Telugu</button>
                  <button className="btn btn-outline-danger m-1">Telugu</button>
                  <button className="btn btn-outline-danger m-1">Telugu</button>
                </div>
              </div>
            </div>
          </div>

          <button className="btn btn-outline-danger ">Browse by Cinemas</button>
        </div>
        <div className="container col-8">
          <h3>Sports in Hyderabad</h3>

          <div className="container-sm bg-light w-78">
            <div className="container mt-4">
              <div className="row">
                {users.map(
                  ({ id, original_title, poster_path, release_date }) => (
                    <div className="col-4 mt-4 " key={id}>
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
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
