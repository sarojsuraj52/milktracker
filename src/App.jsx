import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/pages/Home/Home";
import Profile from "./components/pages/Profile/Profile";
import Explore from "./components/pages/Explore/Explore";
import Add from "./components/pages/Add/Add";
import "./App.css";

function App() {
  const [platform, setPlatform] = useState("unknown");

  useEffect(() => {
    const userAgent = navigator.userAgent.toLowerCase();
    const isWindows = navigator.platform.indexOf("Win") !== -1;
    const isMac = navigator.platform.indexOf("Mac") !== -1;
    const isAndroid = userAgent.indexOf("android") !== -1;
    const isIOS =
      /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

    if (isWindows) {
      setPlatform("Windows");
    } else if (isMac) {
      setPlatform("Mac");
    } else if (isAndroid) {
      setPlatform("Android");
    } else if (isIOS) {
      setPlatform("iOS");
    } else {
      setPlatform("unknown");
    }
  }, []);

  // useEffect(() => {
  //   alert(`you are on ${platform}`);
  // }, [platform]);

  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/add" element={<Add />} />
        <Route path="/profile" element={<Profile device={platform} />} />
      </Routes>
    </div>
  );
}

export default App;
