import { useEffect, useState } from "react";

const AsyncError = () => {
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://wrong-api.com")
      .then((res) => res.json())
      .catch(() => setError("API Failed"));
  }, []);

  if (error) return <p>{error}</p>;
  return <p>Loading...</p>;
};

export default AsyncError;
