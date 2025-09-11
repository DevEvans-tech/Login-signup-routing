import React from "react";
import Login from "./Components/Login";
import SignUp from "./Components/SignUp";
import Forget from "./Components/Forget";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Homepage from "./Page/Homepage";
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/forgot-password" element={<Forget />} />
        <Route path="/" element={<Homepage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
