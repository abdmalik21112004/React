import React from 'react';
import Finish, { Learnt, Welcome} from './welcome';

// import { Summersession,Rainiysession} from "./welcome";

// // export default function App() {
// //   let role = "Agent";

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