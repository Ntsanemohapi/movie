import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="container">
        <div className="jumbotron">
          <h1 className="display-4">Welcome to Review Platform</h1>
          <p className="lead">Discover and review your favorite movies and restaurants.</p>
          <hr className="my-4" />
          <p>Explore movies and restaurants, read reviews, and share your own experiences.</p>
          <div className="row">
            <div className="col-md-6">
              <h3>Movies</h3>
              <p>Browse popular movies, check ratings, and read reviews from the community.</p>
              <a className="btn btn-primary" href="/movies">Explore Movies</a>
            </div>
            <div className="col-md-6">
              <h3>Restaurants</h3>
              <p>Find great restaurants, see ratings, and discover what others think.</p>
              <a className="btn btn-success" href="/restaurants">Explore Restaurants</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
