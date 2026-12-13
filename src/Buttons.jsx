import React from "react";

export default function MailButton() {
  return <a className="email" href="mailto:chellappan135@gmail.com">Email me <span aria-hidden="true">↗</span></a>;
}

const profiles = [
  ["LinkedIn", "https://www.linkedin.com/in/chellappan-ramachandran-ba85a1257/"],
  ["Instagram", "https://www.instagram.com/chellappan_05/"],
  ["GitHub", "https://github.com/Chellappan15"]
];

export function Buttons() {
  return <nav aria-label="Social profiles">{profiles.map(([name, url]) => (
    <a key={name} href={url}>{name} <span aria-hidden="true">↗</span></a>
  ))}</nav>;
}

