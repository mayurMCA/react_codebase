import "./App.css";
import City from "./components/City";
import ConcertsHome from "./components/ConcertsHome";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Trending from "./components/Trending";
import UserNotFound from "./components/UserNotFound";
import About from "./pages/About";
import Home from "./pages/Home";
import Services from "./pages/Services";
import { BrowserRouter, Routes, Route } from "react-router";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Services />} />

          <Route path="concerts">
            <Route index element={<ConcertsHome />} />
            <Route path=":city" element={<City />} />
            <Route path="trending" element={<Trending />} />
          </Route>
          <Route path="*" element={<UserNotFound />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
