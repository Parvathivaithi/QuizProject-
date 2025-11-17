import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./MainComponent/Home";
import Welcome from "./MainComponent/Welcome";
import Signup from "./MainComponent/Signup";
import Login from "./MainComponent/Login";
import Quiz from "./QuizComponent/Quiz";
import Result from "./QuizComponent/Result";

const Router = () => {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
      children: [
        { index: true, element: <Welcome /> },
        { path: "signup", element: <Signup /> },
        { path: "login", element: <Login /> },
      ],
    },
    { path: "/quiz", element: <Quiz /> },
    { path: "/result", element: <Result /> },
  ]);

  return <RouterProvider router={router} />;
};

export default Router;
