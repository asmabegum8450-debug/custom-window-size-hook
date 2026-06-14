import useWindowSize from "./hooks/useWindowSize";
import "./App.css";

function App() {
  const { width, height } = useWindowSize();

  const isMobile = width < 768;

  return (
    <div className="app">
      <h1>StreamBox</h1>

      <h2>
        Width: {width}px | Height: {height}px
      </h2>

      {isMobile ? (
        <div>
          <h3>Mobile Layout</h3>
          <p>Compact streaming interface.</p>
        </div>
      ) : (
        <div>
          <h3>Desktop Layout</h3>
          <p>Full streaming interface.</p>
        </div>
      )}
    </div>
  );
}

export default App;
