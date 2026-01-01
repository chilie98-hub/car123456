import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import BuyCar from "./pages/BuyCar";
import SellCar from "./pages/SellCar";
import WhyUs from "./pages/WhyUs";
import Contact from "./pages/Contact";
import CarDetail from "./pages/CarDetail";

import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />   

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/buy-car" element={<BuyCar />} />
                <Route path="/cars/:id" element={<CarDetail />} />

        <Route path="/sell-car" element={<SellCar />} />

        <Route path="/why-us" element={<WhyUs />} />
        <Route path="/contact" element={<Contact />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
