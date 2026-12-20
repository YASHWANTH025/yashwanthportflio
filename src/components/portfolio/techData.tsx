import type { IconType } from "react-icons";
import { FaLinkedinIn } from "react-icons/fa";
import {
  SiBootstrap,
  SiC,
  SiCss,
  SiDocker,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostman,
  SiReact,
  SiRedux,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

export type OrbitRingId = 0 | 1 | 2;

export type OrbitTechnology = {
  id: string;
  name: string;
  color: string;
  Icon: IconType;
  x?: number;
  y?: number;
  ring?: OrbitRingId;
  startAngle?: number;
  direction?: 1 | -1;
};

function adobeMark(text: "Xd" | "Ai", color: string): IconType {
  return function AdobeMark({ size = 26, ...props }) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
        <rect x="3" y="3" width="26" height="26" rx="3" stroke={color} strokeWidth="2" />
        <text
          x="16"
          y="21"
          fill={color}
          fontFamily="Arial, sans-serif"
          fontSize="13"
          fontWeight="600"
          textAnchor="middle"
        >
          {text}
        </text>
      </svg>
    );
  };
}

const AdobeXd = adobeMark("Xd", "#ff61f6");
const AdobeIllustrator = adobeMark("Ai", "#ff9a00");

const firstRow: Omit<OrbitTechnology, "x" | "y">[] = [
  { id: "figma", name: "Figma", color: "#f24e1e", Icon: SiFigma },
  { id: "react-top", name: "React", color: "#61dafb", Icon: SiReact },
  { id: "c", name: "C Programming", color: "#a8b9cc", Icon: SiC },
  { id: "node-top", name: "Node.js", color: "#83cd29", Icon: SiNodedotjs },
  { id: "redux", name: "Redux", color: "#764abc", Icon: SiRedux },
  { id: "javascript-top", name: "JavaScript", color: "#f7df1e", Icon: SiJavascript },
  { id: "css", name: "CSS3", color: "#1572b6", Icon: SiCss },
];

const secondRow: Omit<OrbitTechnology, "x" | "y">[] = [
  { id: "adobe-xd", name: "Adobe XD", color: "#ff61f6", Icon: AdobeXd },
  { id: "next", name: "Next.js", color: "#f5f5f7", Icon: SiNextdotjs },
  { id: "github-top", name: "GitHub", color: "#f5f5f7", Icon: SiGithub },
  {
    id: "illustrator",
    name: "Adobe Illustrator",
    color: "#ff9a00",
    Icon: AdobeIllustrator,
  },
  { id: "express-top", name: "Express.js", color: "#f5f5f7", Icon: SiExpress },
  { id: "mongodb", name: "MongoDB", color: "#47a248", Icon: SiMongodb },
];

export const topTechRows: OrbitTechnology[][] = [
  firstRow.map((tech, index) => ({ ...tech, x: 400 + (index - 3) * 54, y: 160 })),
  secondRow.map((tech, index) => ({ ...tech, x: 400 + (index - 2.5) * 54, y: 222 })),
];

const orbitRings = [
  { id: 0 as const, cx: 400, cy: 540, rx: 346, ry: 92, rotation: -2, speed: 0.0000275 },
  { id: 1 as const, cx: 405, cy: 548, rx: 302, ry: 84, rotation: -3, speed: -0.0000375 },
  { id: 2 as const, cx: 410, cy: 556, rx: 262, ry: 76, rotation: -4, speed: 0.0000475 },
];

export { orbitRings };

const orbitTech: Omit<OrbitTechnology, "startAngle" | "direction">[] = [
  { id: "html5", name: "HTML5", color: "#e34f26", Icon: SiHtml5, ring: 0 },
  { id: "linkedin", name: "LinkedIn", color: "#0a66c2", Icon: FaLinkedinIn, ring: 0 },
  { id: "tailwind", name: "Tailwind CSS", color: "#06b6d4", Icon: SiTailwindcss, ring: 0 },
  { id: "springboot", name: "Spring Boot", color: "#6db33f", Icon: SiSpringboot, ring: 0 },
  { id: "docker", name: "Docker", color: "#2496ed", Icon: SiDocker, ring: 0 },
  { id: "github", name: "GitHub", color: "#f5f5f7", Icon: SiGithub, ring: 1 },
  { id: "git", name: "Git", color: "#f05032", Icon: SiGit, ring: 1 },
  { id: "typescript", name: "TypeScript", color: "#3178c6", Icon: SiTypescript, ring: 1 },
  { id: "bootstrap", name: "Bootstrap", color: "#7952b3", Icon: SiBootstrap, ring: 1 },
  { id: "react", name: "React", color: "#61dafb", Icon: SiReact, ring: 1 },
  { id: "vscode", name: "VS Code", color: "#007acc", Icon: VscVscode, ring: 2 },
  { id: "mysql", name: "MySQL", color: "#4479a1", Icon: SiMysql, ring: 2 },
  { id: "postman", name: "Postman", color: "#ff6c37", Icon: SiPostman, ring: 2 },
  { id: "javascript", name: "JavaScript", color: "#f7df1e", Icon: SiJavascript, ring: 2 },
  { id: "node", name: "Node.js", color: "#83cd29", Icon: SiNodedotjs, ring: 2 },
];

export const orbitTechnologies: OrbitTechnology[] = orbitTech.map((tech, index) => {
  const indexInRing = orbitTech.slice(0, index).filter((item) => item.ring === tech.ring).length;

  return {
    ...tech,
    startAngle: (indexInRing * 360) / 5 + tech.ring * 18,
    direction: index % 2 === 0 ? 1 : -1,
  };
});
