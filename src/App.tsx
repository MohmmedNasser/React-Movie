import "./css/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import HomeTwo from "./pages/HomeTwo";
import Favorites from "./pages/Favorites";
import NavBar from "./components/NavBar";
import { MovieProvider } from "./Context/MovieProvider";
function App() {
    return (
        <MovieProvider>
            <BrowserRouter>
                <NavBar />
                <main className="main-content">
                    <Routes>
                        <Route index element={<Home />} />
                        <Route path="/favorites" element={<Favorites />} />
                        <Route path="/home2" element={<HomeTwo />} />
                    </Routes>
                </main>
            </BrowserRouter>
        </MovieProvider>
    );
}

export default App;
