import logo from "./logo.svg";
import "./App.css";
import { Route, Routes } from "react-router-dom";

import Main from "./components/Main/main";
import Header from "./components/Header/header";
import Cart from "./components/Cart/Cart";

function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </div>
  );
}

export default App;
