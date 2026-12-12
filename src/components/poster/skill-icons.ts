import type { ComponentType, CSSProperties } from "react";
import { Bot, Braces, Database, FileSearch, KeyRound, Network, RadioTower, Table2, Waypoints, Workflow } from "lucide-react";
import { FaAws, FaJava } from "react-icons/fa6";
import {
  SiApachekafka,
  SiApachemaven,
  SiCss,
  SiDocker,
  SiFastapi,
  SiGit,
  SiGithubactions,
  SiGnubash,
  SiHibernate,
  SiHtml5,
  SiHuggingface,
  SiJavascript,
  SiJenkins,
  SiJetpackcompose,
  SiJsonwebtokens,
  SiKeycloak,
  SiKotlin,
  SiKubernetes,
  SiLangchain,
  SiNextdotjs,
  SiNginx,
  SiOllama,
  SiOpenjdk,
  SiPostgresql,
  SiPython,
  SiRabbitmq,
  SiReact,
  SiSpring,
  SiSpringboot,
  SiSpringsecurity,
  SiTailwindcss,
  SiTypescript,
  SiUbuntu,
  SiVllm,
} from "react-icons/si";

type Icon = ComponentType<{ className?: string; style?: CSSProperties }>;

/**
 * Icon and brand colour for every skill name used on the page. Colours are picked to read on the
 * white badge each icon sits in, so they work in both themes. Concepts without a logo get a drawn icon.
 */
type Brand = {
  icon: Icon;
  color: string;
  /** Full-colour logo file in /public/skills, used in place of the icon where we have one. */
  logo?: string;
  /** The logo is a filled tile (its own background), so it fills the badge edge to edge. */
  tile?: boolean;
};

const BRANDS: Record<string, Brand> = {
  // Backend
  Java: { icon: FaJava, color: "#E76F00", logo: "/skills/java.webp" },
  "Spring Boot": { icon: SiSpringboot, color: "#6DB33F" },
  "Spring Security": { icon: SiSpringsecurity, color: "#6DB33F" },
  "JPA / Hibernate": { icon: SiHibernate, color: "#59666C" },
  "REST APIs": { icon: Braces, color: "#2D8DD6" },
  MyBatis: { icon: Database, color: "#B4282E" },
  Maven: { icon: SiApachemaven, color: "#C71A36" },
  // Microservices
  "Spring Cloud": { icon: SiSpring, color: "#6DB33F" },
  "API Gateway": { icon: Network, color: "#2D8DD6" },
  Kafka: { icon: SiApachekafka, color: "#231F20" },
  RabbitMQ: { icon: SiRabbitmq, color: "#FF6600" },
  WebSocket: { icon: RadioTower, color: "#3E7B0F", logo: "/skills/websocket.webp" },
  // Data and security
  PostgreSQL: { icon: SiPostgresql, color: "#336791", logo: "/skills/postgresql.webp" },
  pgvector: { icon: Waypoints, color: "#336791" },
  "SQL & data modelling": { icon: Table2, color: "#24205A" },
  Keycloak: { icon: SiKeycloak, color: "#008AAA" },
  "OAuth2 / OIDC": { icon: KeyRound, color: "#EB5424" },
  JWT: { icon: SiJsonwebtokens, color: "#D63AFF", logo: "/skills/jwt.webp", tile: true },
  // DevOps
  Docker: { icon: SiDocker, color: "#2496ED" },
  Kubernetes: { icon: SiKubernetes, color: "#326CE5" },
  "Linux (Ubuntu)": { icon: SiUbuntu, color: "#E95420" },
  Nginx: { icon: SiNginx, color: "#009639" },
  Git: { icon: SiGit, color: "#F05032" },
  "GitHub Actions": { icon: SiGithubactions, color: "#2088FF" },
  Jenkins: { icon: SiJenkins, color: "#D24939", logo: "/skills/jenkins.webp" },
  AWS: { icon: FaAws, color: "#FF9900", logo: "/skills/aws.svg" },
  // AI
  Ollama: { icon: SiOllama, color: "#111111" },
  vLLM: { icon: SiVllm, color: "#1E88E5" },
  "RAG pipelines": { icon: Workflow, color: "#7C3AED" },
  LangChain: { icon: SiLangchain, color: "#1C3C3C" },
  LlamaIndex: { icon: FileSearch, color: "#8B5CF6" },
  "Hugging Face": { icon: SiHuggingface, color: "#FF9D00" },
  "Agent tool-calling": { icon: Bot, color: "#E9488A" },
  Python: { icon: SiPython, color: "#3776AB", logo: "/skills/python.webp" },
  FastAPI: { icon: SiFastapi, color: "#009688" },
  // Frontend and mobile
  HTML: { icon: SiHtml5, color: "#E34F26" },
  CSS: { icon: SiCss, color: "#663399" },
  JavaScript: { icon: SiJavascript, color: "#E3C21B" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  React: { icon: SiReact, color: "#149ECA" },
  "Next.js": { icon: SiNextdotjs, color: "#111111" },
  Kotlin: { icon: SiKotlin, color: "#7F52FF", logo: "/skills/kotlin.webp" },
  "Jetpack Compose": { icon: SiJetpackcompose, color: "#4285F4", logo: "/skills/jetpack-compose.webp" },
};

/** Older names still used by CORE_SKILLS, the ticker and the Tools tiles. */
const ALIASES: Record<string, Icon> = {
  Java: SiOpenjdk,
  Microservices: Network,
  "JWT / OAuth2": SiJsonwebtokens,
  "Linux / Bash": SiGnubash,
  "Kotlin / Compose": SiKotlin,
  Spring: SiSpringboot,
  Linux: SiGnubash,
};

/** Icon and brand colour for a skill, falling back to a code-brace icon in ink. */
export function skillBrand(name: string): Brand {
  return BRANDS[name] ?? { icon: ALIASES[name] ?? Braces, color: "#24205A" };
}

/** Brand/concept icon for a skill name, falling back to a generic code-brace icon. */
export function skillIcon(name: string): Icon {
  return ALIASES[name] ?? BRANDS[name]?.icon ?? Braces;
}
