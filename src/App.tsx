import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Wellness from "./pages/Wellness";
import Login from "./pages/Login";

const App: React.FC = () => (
	<>
		<Navbar />
		<Routes>
			<Route path="/" element={<Home />} />
			<Route path="/profile" element={<Profile />} />
			<Route path="/wellness" element={<Wellness />} />
			<Route path="/login" element={<Login />} />
		</Routes>
	</>
);

export default App;
