import React from "react";
import Card from "./component/Card";
import studentsData from "./studentsData";

const App = () => {
    return (
       
        <>
        <div className="bg-black-700 min-h-screen flex " >
          {
           studentsData.map(
            (student)=>
              (
                <Card
                name={student.name}
                rollNo={student.rollNo}
                class={student.class}
                city={student.city}
                />
              ))
          }
        </div>
        
        </>
    )
}

export default App;