import React, { useState } from "react";
const TrafficLight = () => {
    const [color, setColor] = useState("red");

    return (
        <div className="d-flex justify-content-center align-items-center" style={{minHeight: "100vh"}}>
            <div className="traffic-light">
                <div className={color === "red" ? "red light selected" : "red light"} onClick={() => setColor("red")}></div>
                <div className={color === "yellow" ? "yellow light selected" : "yellow light"} onClick={() => setColor("yellow")}></div>
                <div className={color === "green" ? "green light selected" : "green light"} onClick={() => setColor("green")}></div>
            </div>
        </div>
    );
};

export default TrafficLight;