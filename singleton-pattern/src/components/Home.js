import { useState } from "react";
import {dataStore} from "../data";

export default function Home() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    let dataObject = new dataStore();
    // const dataObject2 = new dataStore();

    // console.log(dataObject.getData());
    dataObject.addData({ name, password });
    console.log(dataObject.getData());
    // console.log(dataObject.getData());
    // console.log(dataObject2.getData());

    dataObject = null;
  };

  return (
    <div className="h-screen w-full border-2 border-black flex flex-col  items-center justify-center ">
      <div className="flex flex-col h-[30vh] w-[30vw] border-2 border-black gap-y-2  items-center justify-center">
        <input
          type="text"
          className="border-2 border-black "
          placeholder="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        ></input>
        <input
          type="password"
          className="border-2 border-black "
          placeholder="password"
          onChange={(e) => setPassword(e.target.value)}
          value={password}
        ></input>
        <button className="border-2 border-black" onClick={handleSubmit}>
          Submit
        </button>
      </div>
    </div>
  );
}
