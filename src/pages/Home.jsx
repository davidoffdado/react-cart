import React from "react";
import "../styles/App.css";

function Home() {
  return (
    <div className="home">
      <h1>Welcome to React Cart</h1>
      <p>Buy amazing products from the FakeStore API!</p>
      <img src="https://fakestoreapi.com/icons/logo.png" alt="store" />
    </div>
  );
}

export default Home;
