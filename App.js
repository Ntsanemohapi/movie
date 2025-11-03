import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import MovieList from './components/MovieList';
import RestaurantList from './components/RestaurantList';
import Details from './components/Details';
import ReviewList from './components/ReviewList';
import Login from './components/Login';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<MovieList />} />
          <Route path="/home" element={<Home />} />
          <Route path="/movies" element={<MovieList />} />
          <Route path="/restaurants" element={<RestaurantList />} />
          <Route path="/movie/:id" element={<Details type="movie" />} />
          <Route path="/restaurant/:id" element={<Details type="restaurant" />} />
          <Route path="/reviews" element={<ReviewList />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
