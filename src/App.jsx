import './App.css';
import User from "./components/User/User.jsx";
import { useState } from "react";

function App() {
    const [familiar, setFamiliar] = useState(false);
  return (
      <div>
          <h2>Is Familiar: {familiar.toString()}</h2>
          <button onClick={()=>setFamiliar(!familiar)} style={{cursor:'pointer'}}>Toggle Friend</button>
          <User familiar={familiar}></User>
      </div>
  )
}

export default App
