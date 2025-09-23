export const Welcome = () => {
  return <h1>Marhama bikum</h1>;
};

export const Learnt = ({ greeting, age }) => {
  return (
    <h4>
      {greeting} {age} Today I was learnt export & Import for React
    </h4>
  );
};

const Finish = () => {
  return <h5>----------------------Finish------------------------</h5>;
};
export default Finish;
