import React from "react";
import kids_list from "./KidsData";
import "../App.css";

function Kids() {
  return (
    <div className="cards-container">
      {kids_list.map((k, index) => (
        <article className="card" key={index}>
          <img src={k.url} alt={k.name} />
          <h3>{k.name}</h3>
          <p>{k.price}</p>
        </article>
      ))}
    </div>
  );
}

export default Kids;
