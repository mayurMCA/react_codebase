import React from "react";
import "../style/concerts.css";
import { useParams } from "react-router-dom";

export default function City() {
const {city} = useParams()



  return (
    <>
      <h2>This is City Component</h2>
      <h1>My Selected City is {city}</h1>
    </>
  );
}
