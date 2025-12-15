import { useState } from "react";
import "./App.css";
import Crud from "./component/Crud";
import Student from "./component/Student";
import Productcrud from "./component/Productcrud";
import Inputcruds from "./component/Inputcruds";

function App() {


  return (
     <div>
       {/* <Crud></Crud> */}
       {/* <Student/> */}
       {/* <Productcrud/> */}
       <Inputcruds/>
       {/* <Crud/> */}
     </div>

  );
}

export default App;
