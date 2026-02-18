import { BrowserRouter, Routes, Route } from "react-router-dom";

import Homepage from "./pages/Homepage"
import Prodotti from "./pages/Prodotti"
import Chi_siamo from "./pages/Chi_siamo"
import DefaultLayout from "./layouts/DefaultLayout"

function App() {


  return <BrowserRouter>

      <Routes>

        <Route Component={DefaultLayout}>
          <Route path="/" Component={Homepage}></Route>
          <Route path="/chi-siamo" Component={Chi_siamo} ></Route>
          <Route path="/prodotti" Component={Prodotti}></Route>
        </Route>

      </Routes>


    </BrowserRouter>
  


}

export default App