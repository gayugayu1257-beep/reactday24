import { useState } from "react";

const CrashButton = () => {
  const [crash, setCrash] = useState(false);

  if (crash) {
    throw new Error("Button Click Error");
  }

  return <button onClick={() => setCrash(true)}>Crash App</button>;
};

export default CrashButton;
