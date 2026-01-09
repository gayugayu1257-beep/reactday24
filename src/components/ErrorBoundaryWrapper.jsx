import { ErrorBoundary } from "react-error-boundary";

const FallbackUI = ({ error, resetErrorBoundary, message }) => {
  return (
    <div style={{ padding: 20, background: "#ffe6e6" }}>
      <h2>Something went wrong 😢</h2>
      <p>{message}</p>
      <p style={{ color: "red" }}>{error.message}</p>
      <button onClick={resetErrorBoundary}>Reset</button>
    </div>
  );
};

const ErrorBoundaryWrapper = ({ children, message }) => {
  return (
    <ErrorBoundary
      FallbackComponent={(props) => (
        <FallbackUI {...props} message={message} />
      )}
      onError={(error, info) => {
        console.error("Logged Error:", error, info);
      }}
    >
      {children}
    </ErrorBoundary>
  );
};

export default ErrorBoundaryWrapper;
