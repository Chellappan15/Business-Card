import React from "react";
import MailButton, { Buttons } from "./Buttons";

export default function MainContent() {
  return (
    <article>
      <header>
        <h1>Chellappan R<span aria-hidden="true">.</span></h1>
        <p className="role">Software Developer · Agentic AI</p>
        <MailButton />
      </header>
      <section><h2>About</h2><p>I build software and develop AI agents. I love learning how things work and putting that knowledge into code.</p></section>
      <section><h2>Interests</h2><p>Gaming, coding and spending my weekends watching 20 drivers race around a track.</p></section>
      <Buttons />
    </article>
  );
}


