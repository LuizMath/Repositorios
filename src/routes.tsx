import type { JSX } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import Main from "./pages/Main";
import Repositorio from "./pages/Repositorio";

const RoutesService = (): JSX.Element => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/repositorio/:repositorio" element={<Repositorio />} />
      </Routes>
    </BrowserRouter>
  );
};

export default RoutesService;
