import type { IconType } from "react-icons";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiNestjs,
  SiNodedotjs,
  SiSolidity,
  SiGraphql,
  SiTailwindcss,
  SiPython,
  SiDocker,
  SiFigma,
} from "react-icons/si";

export type Stack = { Icon: IconType; name: string };

/** Reflects Richard's real top skills: Next.js, NestJS, web3 / Solidity, etc. */
export const STACKS: Stack[] = [
  { Icon: SiNextdotjs, name: "Next.js" },
  { Icon: SiReact, name: "React" },
  { Icon: SiTypescript, name: "TypeScript" },
  { Icon: SiNestjs, name: "NestJS" },
  { Icon: SiNodedotjs, name: "Node.js" },
  { Icon: SiSolidity, name: "Solidity" },
  { Icon: SiGraphql, name: "GraphQL" },
  { Icon: SiTailwindcss, name: "Tailwind" },
  { Icon: SiPython, name: "Python" },
  { Icon: SiDocker, name: "Docker" },
  { Icon: SiFigma, name: "Figma" },
];
