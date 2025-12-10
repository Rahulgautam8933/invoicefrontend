import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Invoice from "./components/Invoice";
import './App.css'
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <BrowserRouter>
      <div><Toaster /></div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/invoice/:id" element={<Invoice />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
