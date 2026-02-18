import React from "react";
import men_list from "./MenData";
import "../App.css";

function Men() {
  return (
    <div className="cards-container">
      {men_list.map((m, index) => (
        <article className="card" key={index}>
          <img src={m.url} alt={m.name} />
          <h3>{m.name}</h3>
          <p>{m.price}</p>
        </article>
      ))}
    </div>
  );
}

export default Men;
