import { useState } from "react";
import Navbar from "./assets/Navbar";
import "./App.css";

function App() {
  const [liked, setLiked] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [count, setCount] = useState(0);
  return (
    <div>
      <button
    
        onClick={() => setLiked(!liked)}
      >
        {liked ? "Liked" : "Like"}
      </button>

      <br /><br />

      <button
  
        onClick={() => setSubscribed(!subscribed)}
      >
        {subscribed ? "Subscribed" : "Subscribe"}
      </button><br></br><br></br>
      <button onClick={() => setCount(count + 1)}>
        Count {count}
      </button>
    </div>
  );
}

export default App;
