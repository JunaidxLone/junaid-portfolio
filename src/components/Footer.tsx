import { personalInfo } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer>
      <a href={"mailto:" + personalInfo.email}>{personalInfo.email}</a>
      <span>Design inspired by <a href="https://brittanychiang.com/" rel="noreferrer" target="_blank">Brittany Chiang</a>.</span>
    </footer>
  );
}
