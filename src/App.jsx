//  import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
 import './App.css'
import StudentManagement from './CheckBoxes'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App


// // for mee main ne kuch try kiya h;
// // function Ravi(){
// //   return (
// //     <h1>Hello World</h1>
// //   )
// // }
// // export default Ravi;


// //state in react js
// import { useState } from 'react';
// import Counter from './Counter';
// function App() {
//   const [fruit, setFruit] = useState("mango");
// const handleClick = () => {setFruit("banana")}
//   return (
//     <div>
//       <h1> stgare in a react js</h1>
//       <h1>{fruit}</h1>
//       <button onClick={handleClick}>chang the fruit</button>
//       <Counter />
//     </div>
//   );
// }

// export default App;


// Toggle or Hide and show in react
// import { useState } from 'react';
// function App() {
//   const [display,setDisplay] = useState(true);
//   return (
//     <>
//     <h1>Toggle or Hide and show in react</h1>
//     {
//      display? <h1>Ravi kumar true </h1>:null  //this is if else condition
// }
// <button onClick={() => setDisplay(!display)}>Toggle</button>
//     </>
//   )
// }
// export default App;


//This is a examle of multipul condition;
// import { useState } from 'react';
// function App() {
//   const [count,setCount] = useState(0);
//   return (
//     <div>
//     <h1>{count}</h1>
//       <button onClick={() => setCount(count + 1)}>Increment</button>
//     {
//       count==0? <h1>condition 0</h1>
//       :count==1?<h1>condition 1</h1>
//       :count==2?<h1>condition 2</h1>
//       :count==3?<h1>condition 3</h1>
//       :count==4?<h1>condition 4</h1>
//       :count==5?<h1>condition 5</h1>
//       :null
//   }
//     </div>
//   )
// }
// used prop in jsx
// import User from"./User"
// function  App(){
//   // let name="Ravi kumar";
//   // let age=24 ;
//   // let email = "ravi@1234";
//   let userObject={
//      name:"Ravi kumar",
//      age:24 ,
//      email : "ravi@1234"
//   }
//   let userObject1={
//      name:"Ravi kumar",
//      age:24 ,
//      email : "ravi@1234"
//   }
//   let userObject2={
//      name:"Ravi kumar",
//      age:24 ,
//      email : "ravi@1234"
//   }
// return (
//   <div>
//     <h1>Props in React js</h1>
//     {/* <h1>{name}</h1> */}
//    {/* <User name={"Ravi kumar"}/> */}
//    {/* <User name={name}/> */}

//    {/* more value pass */}
//    {/* <User name={name} age={age} email={email}/> */}

//    {/* pass by help of object */}
//    <User user={userObject} />
//    <User user={userObject1} />
//    <User user={userObject2} />

//   </div>
// )
// }
// export default App;

// // Get input field value
// import React, { useState } from "react";

// function App() {
//   const [val, setVal] = useState("Anil Sidhu");

//   const handleChange = (event) => {
//     setVal(event.target.value);
//   };

//   return (
//     <div>
//       <h1>Get Input Field Value</h1>
//       <input
//         type="text"
//         onChange={handleChange}
//         placeholder="Enter Username"
//         value={val}
//       />
//       <h1>{val}</h1>
//     </div>
//   );
// }

// export default App;


// controlled component explain
// import { useState } from 'react'
// function App(){
//    const [name,setName]=useState(' ')
//    const [email,setEmail]=useState(' ')
//    const [password,setPassword]=useState(' ')
//    return (
//       <div>
//          <h1>contralled component</h1>
//          <form action="" method="get"></form>
//          <input type="text" onChange={(event)=>setName(event,target.value)}  placeholder='insert you name' />
//          <br /><br />
//          <input type="text" onChange={(event)=>setEmail(event,target.value)}  placeholder='insert you email' />
//          <br /><br />
//          <input type="text" onChange={(event)=>setPassword(event,target.value)} placeholder='insert you password' />
//          <br /><br />
//          <button>Summit</button>
//          <br /><br />
//          <h1>{name}</h1>
//          <h1>{email}</h1>
//          <h1>{password}</h1>
//       </div>
//    )
// }
// export default App;


function App(){
   return(
      <StudentManagement/>
   )
}
export default App;