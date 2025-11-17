import React, { useContext } from "react";
import "./Home.css";
import { Outlet, Link } from "react-router-dom";
import { MyContext } from "../Context";

const Home = () => {
  let allValues = useContext(MyContext);

  let user = allValues[4];

  return (
    <div className="home">
      <nav>
        <div>
          <Link to="/">
            <h1>QUIZ APP</h1>
          </Link>
        </div>
        {user ? (
          <h1>{user.name}</h1>
        ) : (
          <div>
            <Link to="login">
              <button>Login</button>
            </Link>
            <Link to="signup">
              <button>Sign Up</button>
            </Link>
          </div>
        )}
      </nav>

      <Outlet></Outlet>
    </div>
  );
};

export default Home;
