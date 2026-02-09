import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header, Footer } from "@/components/Layout";
import { Toaster } from "@/components/ui/toaster";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Vehicules from "@/pages/Vehicules";
import VehiculeDetail from "@/pages/VehiculeDetail";
import Reservation from "@/pages/Reservation";
import Confirmation from "@/pages/Confirmation";

function App() {
  return (
    <div className="App min-h-screen bg-[#E8E3D6]">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/vehicules" element={<Vehicules />} />
          <Route path="/vehicule/:id" element={<VehiculeDetail />} />
          <Route path="/reservation/:id" element={<Reservation />} />
          <Route path="/confirmation" element={<Confirmation />} />
        </Routes>
        <Footer />
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;
