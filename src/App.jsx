import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import Franchise from "./pages/Franchise";
import Contac from "./pages/Contac";
import Facilities from "./pages/Facilities";
import Classes from "./pages/Classes";
import Admissions from "./pages/Admissions";
import Activites from "./pages/Activites";


function App() {
  return (
    <>
     <BrowserRouter>
      <Navbar />
     <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/franchise" element={<Franchise />} />
      <Route path="/contact" element={<Contac />} />
      <Route path="/facilities" element={<Facilities />} />
      <Route path="/classes" element={<Classes />} />
      <Route path="/admissions" element={<Admissions />} />
      <Route path="/activities" element={<Activites />} />
     </Routes>
     <Footer/>
     </BrowserRouter>
    
      
    </>
  );
}

export default App;