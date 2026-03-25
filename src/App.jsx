import health from "./helathsite-app";

export default function App() {
  return (<div className="App">
      <h1>Healthsite App</h1>
      <p>{health()}</p>
    </div>
  );
}