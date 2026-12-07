// Pile technique affichée dans l'onglet « Stack technique ».
// icon : « si… » = logo de marque (simple-icons), sinon nom d'une icône Lucide (components/Icon.jsx).
export const stackGroups = [
  {
    id: 'front',
    items: [
      { name: 'React', icon: 'siReact' },
      { name: 'TypeScript', icon: 'siTypescript' },
      { name: 'JavaScript', icon: 'siJavascript' },
      { name: 'HTML5', icon: 'siHtml5' },
      { name: 'CSS3', icon: 'siCss' },
      { name: 'Tailwind CSS', icon: 'siTailwindcss' },
    ],
  },
  {
    id: 'back',
    items: [
      { name: 'PHP', icon: 'siPhp' },
      { name: 'Laravel', icon: 'siLaravel' },
      { name: 'Node.js', icon: 'siNodedotjs' },
      { name: 'Express', icon: 'siExpress' },
      { name: 'Python', icon: 'siPython' },
    ],
  },
  {
    id: 'mobile',
    items: [
      { name: 'Flutter', icon: 'siFlutter' },
      { name: 'React Native', icon: 'siReact' },
      { nameKey: 'showcase.items.mobileFirst', icon: 'Smartphone' },
    ],
  },
  {
    id: 'data',
    items: [
      { name: 'MySQL', icon: 'siMysql' },
      { name: 'Oracle PL/SQL', icon: 'Database' },
      { name: 'Firebase', icon: 'siFirebase' },
      { name: 'Supabase', icon: 'siSupabase' },
      { name: 'Vercel', icon: 'siVercel' },
      { name: 'Netlify', icon: 'siNetlify' },
    ],
  },
  {
    id: 'sys',
    items: [
      { name: 'C', icon: 'siC' },
      { name: 'Linux', icon: 'siLinux' },
      { name: 'Git', icon: 'siGit' },
      { nameKey: 'showcase.items.network', icon: 'Network' },
      { nameKey: 'showcase.items.vlan', icon: 'Layers' },
      { nameKey: 'showcase.items.protocols', icon: 'Server' },
      { nameKey: 'showcase.items.security', icon: 'ShieldCheck' },
    ],
  },
]
