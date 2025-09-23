import React from "react";
import Finish, { Learnt, Welcome } from "./welcome";
import Vegetables from "./Vegetables";

const App = () => {
  const greeting = "Hello Function Component!";
  const age = 23;

  //1. Cabbage
  //2. Garlic
  //3. Apple

  return (
    <>
      <h1>{greeting}</h1>
      <Learnt greeting={greeting} age={age} />
      <Learnt />
      <Vegetables />
      <Welcome />
      <Finish />
    </>
  );
};

export default App;
