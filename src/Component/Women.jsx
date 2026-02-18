import React from "react";
import women_list from "./WomenData";
import "../App.css";

function Women() {
  return (
    <div className="cards-container">
      {women_list.map((w, index) => (
        <article className="card" key={index}>
          <img src={w.url} alt={w.name} />
          <h3>{w.name}</h3>
          <p>{w.price}</p>
        </article>
      ))}
    </div>
  );
}

export default Women;
