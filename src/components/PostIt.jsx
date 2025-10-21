import React from "react";

export function PostIt({ id, title, description, eliminarNota}) {
  return (
    <li className="col-xs-12 post-it">
      <div>
        <span className="close" onClick={() => eliminarNota(id)}>
          X
        </span>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </li>
  );
}