import {
  SiCss,
  SiExpress,
  SiFirebase,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiNpm,
  SiReact,
  SiTailwindcss,
} from 'react-icons/si';

const icons = {
  html5: SiHtml5,
  css3: SiCss,
  javascript: SiJavascript,
  react: SiReact,
  tailwind: SiTailwindcss,
  node: SiNodedotjs,
  express: SiExpress,
  mongodb: SiMongodb,
  firebase: SiFirebase,
  git: SiGit,
  npm: SiNpm,
};

export default function SkillIcon({ icon, size = 16, className = '', ...rest }) {
  const Icon = icons[icon];
  if (!Icon) return null;
  return <Icon size={size} className={className} aria-hidden="true" focusable="false" {...rest} />;
}
