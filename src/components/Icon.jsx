import {
  Armchair, Award, Briefcase, Building2, Code, Database, FileUser, Globe, GraduationCap, Heart, Hotel,
  Layers, LayoutTemplate, Mail, MapPin, Megaphone, Pin, Send, User, MessageSquare, Clock, Languages, ExternalLink, ArrowUpRight, Download, FolderOpen, MessageCircleHeart, Monitor, Network, Orbit, Rocket,
  School, Server, ShieldCheck, Shirt, ShoppingCart, Smartphone, Sparkles, Sprout, Store, Users,
} from 'lucide-react'

const MAP = {
  Armchair, Award, Briefcase, Building2, Code, Database, FileUser, Globe, GraduationCap, Heart, Hotel,
  Layers, LayoutTemplate, Mail, MapPin, Megaphone, Pin, Send, User, MessageSquare, Clock, Languages, ExternalLink, ArrowUpRight, Download, FolderOpen, MessageCircleHeart, Monitor, Network, Orbit, Rocket,
  School, Server, ShieldCheck, Shirt, ShoppingCart, Smartphone, Sparkles, Sprout, Store, Users,
}

export default function Icon({ name, size = 20, strokeWidth = 1.75, ...rest }) {
  const C = MAP[name] || Code
  return <C size={size} strokeWidth={strokeWidth} aria-hidden="true" {...rest} />
}
