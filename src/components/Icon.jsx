import {
  Armchair, Award, Building2, Code, Database, FileUser, Globe, GraduationCap, Heart, Hotel,
  Layers, LayoutTemplate, Megaphone, MessageCircleHeart, Monitor, Network, Orbit, Rocket,
  School, Server, ShieldCheck, Shirt, ShoppingCart, Sparkles, Sprout, Store, Users,
} from 'lucide-react'

const MAP = {
  Armchair, Award, Building2, Code, Database, FileUser, Globe, GraduationCap, Heart, Hotel,
  Layers, LayoutTemplate, Megaphone, MessageCircleHeart, Monitor, Network, Orbit, Rocket,
  School, Server, ShieldCheck, Shirt, ShoppingCart, Sparkles, Sprout, Store, Users,
}

export default function Icon({ name, size = 20, strokeWidth = 1.75, ...rest }) {
  const C = MAP[name] || Code
  return <C size={size} strokeWidth={strokeWidth} aria-hidden="true" {...rest} />
}
