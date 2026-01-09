const TryCatchExample = () => {
  const handleClick = () => {
    try {
      throw new Error("Sync Error");
    } catch (err) {
      console.error(err);
      alert("Error handled with try-catch");
    }
  };

  return <button onClick={handleClick}>Try Catch</button>;
};

export default TryCatchExample;
