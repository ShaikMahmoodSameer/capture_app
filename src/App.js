import React from "react";
import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PosterGenerator3 from "./Pages/PosterGenerator3";
// import Home from "./Pages/Home";
// import PosterGenerator2 from "./Pages/PosterGenerator2";

const App = () => {
    return (
        <div className="App">
            <Router>
                <Routes>
                    <Route path="/" element={<PosterGenerator3 />} />
                    {/* <Route path="/" element={<PosterGenerator2 />} /> */}
                    {/* <Route path="/postergen3" element={<PosterGenerator3 />} /> */}
                    {/* <Route path="/generate-poster" element={<PosterGenerator2 />} /> */}
                </Routes>
            </Router>
        </div>
    );
};

export default App;
