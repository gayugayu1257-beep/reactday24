import ErrorBoundaryWrapper from "./components/ErrorBoundaryWrapper";
import Counter from "./components/Counter";
import CrashButton from "./components/CrashButton";
import TryCatchExample from "./components/TryCatchExample";
import AsyncError from "./components/AsyncError";
import FormError from "./components/FormError";
import JokeGenerator from "./components/JokeGenerator";

function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Day 24 – Error Boundaries</h1>

      <ErrorBoundaryWrapper message="Counter crashed">
        <Counter />
      </ErrorBoundaryWrapper>

      <ErrorBoundaryWrapper message="Crash button failed">
        <CrashButton />
      </ErrorBoundaryWrapper>

      <TryCatchExample />
      <AsyncError />
      <FormError />

      <ErrorBoundaryWrapper message="Joke API failed">
        <JokeGenerator />
      </ErrorBoundaryWrapper>
    </div>
  );
}

export default App;
