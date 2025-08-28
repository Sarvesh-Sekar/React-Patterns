import logo from "./logo.svg";
import "./App.css";
import {TweetResults} from "./components/TweetResults";

function App() {
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="text-3xl">This is tweet Todo</div>
      <TweetResults />
    </div>
  );
}

export default App;
