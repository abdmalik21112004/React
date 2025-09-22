import React from 'react';
import Finish, { Learnt, Welcome } from './welcome';

const App = () => {
  const greeting = 'Hello Function Component!';

  return (
    <>
      <h1>{greeting}</h1>
      <Learnt />
      <Learnt />
      <Welcome />
      <Finish />
    </>
  );
};

export default App;
