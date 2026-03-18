
import { Home } from "./pages/Home";
import { Destino } from "./pages/Destino";
import { Experiencias } from "./pages/Experiencias";
import { Populares } from "./pages/Populares";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Header } from "./components/Header";

export const App = () => {
  return (
    <>
      
      <BrowserRouter>

        <Header/>

        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/Destino" element={<Destino />} />
          <Route path="/Experiencias" element={<Experiencias />} />
          <Route path="/Populares" element={<Populares />} />
        </Routes>

      </BrowserRouter>


    </>
  )
}
