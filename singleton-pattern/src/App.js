
import "./App.css";

import Card from "./components/Card";
import Home from "./components/Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    // <div className="h-screen w-full border-2 border-black flex flex-col  items-center justify-center ">
    //   <div className="flex flex-col h-[30vh] w-[30vw] border-2 border-black gap-y-2  items-center justify-center">
    //     <input
    //       type="text"
    //       className="border-2 border-black "
    //       placeholder="name"
    //       value={name}
    //       onChange={(e) => setName(e.target.value)}
    //     ></input>
    //     <input
    //       type="password"
    //       className="border-2 border-black "
    //       placeholder="password"
    //       onChange={(e) => setPassword(e.target.value)}
    //       value={password}
    //     ></input>
    //     <button className="border-2 border-black" onClick={handleSubmit}>
    //       Submit
    //     </button>
    //   </div>

    // </div>

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/card" element={<Card />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
