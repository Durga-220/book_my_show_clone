import logo from './logo.svg';
import './App.css';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import Activities from './Components/Activities'
import Movies from './Components/Movies'
import BookMyShow from './Components/BookMyShow'
import Stream from './Components/Stream';
import Events from './Components/Events';
import Sports from './Components/Sports';
import ListYourShow from './Components/ListYourShow';
import Carporates from './Components/Carporates';
import Offers from './Components/Offers';
import GiftCards from './Components/GiftCards';
import CardOpened from './Components/CardOpened';
import Login from './Components/Login';
function App() {
  return (
    <>
      <BrowserRouter>
      <Navbar/>
        <Routes>
            <Route path="/" element={<BookMyShow/>}/>
            <Route path="/movies" element={<Movies/>} />
            <Route path="/stream" element={<Stream/>} />
            <Route path="/events" element={<Events/>} />
            <Route path="/sports" element={<Sports/>} />
            <Route path="/activities" element={<Activities/>} />

            <Route path="/listyourshow" element={<ListYourShow/>} />
            <Route path="/carporates" element={<Carporates/>} />
            <Route path="/offers" element={<Offers/>} />
            <Route path="/giftcards" element={<GiftCards/>} />

            <Route path='/cardopened' element={<CardOpened/>} />

            <Route path='/login' element={<Login/>} />
          </Routes>
    
      
      <Footer/>
      </BrowserRouter>
    </>
  );
}

export default App;
