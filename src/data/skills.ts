import {
  siCplusplus,
  siPython,
  siJavascript,
  siTypescript,
  siMysql,
  siReact,
  siHtml5,
  siCss,
  siTailwindcss,
  siNodedotjs,
  siExpress,
  siOpenapiinitiative,
  siScikitlearn,
  siUltralytics,
  siOpencv,
  siGooglecloud,
  siDocker,
  siKubernetes,
  siK3s,
  siFirebase,
  siMongodb,
  siRedis,
  siMqtt,
  siGit,
  siGithub,
  siLinux,
  siPostman,
} from 'simple-icons'

/** A brand icon from simple-icons, or a short monogram when no brand mark exists. */
export type SkillIcon = { path: string; hex: string } | { mono: string }

export type Skill = { name: string; icon: SkillIcon }
export type SkillGroup = { id: string; title: string; caption: string; skills: Skill[] }

const si = (i: { path: string; hex: string }): SkillIcon => ({ path: i.path, hex: i.hex })
const mono = (m: string): SkillIcon => ({ mono: m })

/**
 * Add a technology by appending to a group's `skills`.
 * Use `si(siX)` for a simple-icons mark, or `mono('Ab')` for a short text badge.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    caption: 'lang',
    skills: [
      { name: 'C++', icon: si(siCplusplus) },
      { name: 'Python', icon: si(siPython) },
      { name: 'JavaScript', icon: si(siJavascript) },
      { name: 'TypeScript', icon: si(siTypescript) },
      { name: 'SQL', icon: si(siMysql) },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    caption: 'web.ui',
    skills: [
      { name: 'React', icon: si(siReact) },
      { name: 'HTML', icon: si(siHtml5) },
      { name: 'CSS', icon: si(siCss) },
      { name: 'Tailwind CSS', icon: si(siTailwindcss) },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    caption: 'server',
    skills: [
      { name: 'Node.js', icon: si(siNodedotjs) },
      { name: 'Express.js', icon: si(siExpress) },
      { name: 'REST APIs', icon: si(siOpenapiinitiative) },
      { name: 'Microservices', icon: mono('µs') },
    ],
  },
  {
    id: 'ml',
    title: 'AI / Machine Learning',
    caption: 'ml',
    skills: [
      { name: 'Scikit-learn', icon: si(siScikitlearn) },
      { name: 'YOLOv8', icon: si(siUltralytics) },
      { name: 'Computer Vision', icon: si(siOpencv) },
      { name: 'K-Means', icon: mono('k') },
      { name: 'Model Evaluation', icon: mono('f1') },
      { name: 'Optimization Algorithms', icon: mono('∇') },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & Infrastructure',
    caption: 'infra',
    skills: [
      { name: 'AWS', icon: mono('aws') },
      { name: 'Google Cloud', icon: si(siGooglecloud) },
      { name: 'Docker', icon: si(siDocker) },
      { name: 'Kubernetes', icon: si(siKubernetes) },
      { name: 'Minikube', icon: mono('mk') },
      { name: 'K3d', icon: si(siK3s) },
      { name: 'Firebase', icon: si(siFirebase) },
    ],
  },
  {
    id: 'data',
    title: 'Databases & Messaging',
    caption: 'data',
    skills: [
      { name: 'MongoDB', icon: si(siMongodb) },
      { name: 'Redis', icon: si(siRedis) },
      { name: 'Firestore', icon: si(siFirebase) },
      { name: 'MQTT', icon: si(siMqtt) },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    caption: 'tools',
    skills: [
      { name: 'Git', icon: si(siGit) },
      { name: 'GitHub', icon: si(siGithub) },
      { name: 'Linux', icon: si(siLinux) },
      { name: 'VS Code', icon: mono('vs') },
      { name: 'Postman', icon: si(siPostman) },
    ],
  },
]
