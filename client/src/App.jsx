import React from "react";
import { Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import LeaveDetailsPage from "./pages/LeaveDetailsPage";
import LeavelistPage from "./pages/LeavelistPage";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getUser } from "./redux/authSlice";

const App = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getUser());
  }, [dispatch]);
  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/leaves/:leaveId" element={<LeaveDetailsPage />} />
        <Route path="/" element={<LeavelistPage />} />
      </Routes>
    </>
  );
};

export default App;
