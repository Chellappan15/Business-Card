import React from "react";
import MainContent from "./Main";

export default function Contents() {
  return (
    <main className="card">
      <div className="portrait">
        <img src={import.meta.env.BASE_URL + "Chellappan.JPG"} alt="Chellappan R" />
      </div>
      <MainContent />
    </main>
  );
}

