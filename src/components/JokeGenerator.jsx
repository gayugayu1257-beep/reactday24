import { useEffect, useState } from "react";

const JokeGenerator = () => {
  const [joke, setJoke] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://wrong-joke-api.com")
      .then((res) => res.json())
      .then((data) => setJoke(data.joke))
      .catch(() => setError("Jokes not available"));
  }, []);

  if (error) return <p>{error}</p>;
  return <p>{joke || "Loading joke..."}</p>;
};

export default JokeGenerator;
