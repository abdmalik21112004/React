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

// //   if (role === "Admin") {
// //     role = <AdminPage />;
// //   } else if (role === "Agent") {
// //     role = <AgentPage />;
// //   } else {
// //     role = <CustomerPage />;
// //   }

// //   return <div>{role}</div>;
// // }

// // const AgentPage = () => {
// //   return <div>Asalamu alaikum Agent</div>;
// // };

// // const CustomerPage = () => {
// //   return <div>Asalamu alaikum Customer</div>;
// // };

// // const AdminPage = () => {
// return <div>Asalamu alaikum Admin</div>;
// // };

// // // Log to console
// // console.log('Hello console');


// export default function Whether() {
//   let rain = true;
//   let display;

//   if (rain === true) {
//     display = <Rainiysession/>;
//   } else {
//     display = <Summersession />;
//   }

//   return <div>{display}</div>;
  
// }
// console.log("Enjoy");


export default function Message() {
  let text = "Assalamu Alaikum";
  return <Welcome text={text} />;
}