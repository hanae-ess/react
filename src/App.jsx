import Todolist from "./compomentes/Todolist";
import Counter from "./compomentes/counter"
import Display from "./compomentes/Display";
import NotFound from "./compomentes/NotFound";

import { BrowserRouter as Routersss, Routes, Route } from "react-router-dom";



function App() {
  return (
    <>

    <Routersss>
      <Routes>
        <Route index element={<Todolist />} />
      <Route path="/counterinara>y" element={<Counter />} />
        <Route path="/display" element={<Display />} />
        <Route path="*" element={<NotFound />} />

      </Routes>
    </Routersss>


      {/* <Todolist />
      <Counter />
      <Display /> */}

    </>
  );
}

export default App;
