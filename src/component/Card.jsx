import React from "react";

const Card = (props) => {
    return (
        <div className="bg-gray-400 text-black w-52 h-52 p-6 m-3 rounded shadow-lg text-center">
            <h2 className="text-xl font-semibold mb-2">{props.name}</h2>
            <p>Roll No: {props.rollNo}</p>
            <p>City: {props.city}</p>
        </div>
    )
}

export default Card;