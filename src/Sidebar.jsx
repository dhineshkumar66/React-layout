import React from "react";

export default function Sidebar() {
  const style = {
    ul: {
      listStyle: "none",
      display: "flex",
      flexDirection: "column",
      padding: 0,
    },
    a: {
      textDecoration: "none",
      padding: "10px",
      color: "black",
      display: "block",
    },
  };

  return (
    <div>
      <ul style={style.ul}>
        <li>
          <a href="#" style={style.a}>Dashboard</a>
        </li>
        <li>
          <a href="#" style={style.a}>Images</a>
        </li>
        <li>
          <a href="#" style={style.a}>Features</a>
        </li>
        <li>
          <a href="#" style={style.a}>More</a>
        </li>
      </ul>
    </div>
  );
}