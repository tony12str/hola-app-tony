import { useEffect, useState } from "react";

function App() {
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    fetch("https://dmw5clxuzk.execute-api.us-east-1.amazonaws.com/dev")
      .then(res => res.json())
      .then(data => setMensaje(data.message));
  }, []);

  return (
    <div>
      <h1>Ambiente TONY-DEV</h1>
      <p>{mensaje}</p>
    </div>
  );
}

export default App;