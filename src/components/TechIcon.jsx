import {
  siC, siCss, siExpress, siFirebase, siFlutter, siGit, siHtml5, siJavascript, siLaravel, siLinux, siMysql,
  siNetlify, siNodedotjs, siPhp, siPython, siReact, siSupabase, siTailwindcss, siTypescript, siVercel,
} from 'simple-icons'
import Icon from './Icon'

const SI = {
  siC, siCss, siExpress, siFirebase, siFlutter, siGit, siHtml5, siJavascript, siLaravel, siLinux, siMysql,
  siNetlify, siNodedotjs, siPhp, siPython, siReact, siSupabase, siTailwindcss, siTypescript, siVercel,
}

// logo trop sombre pour un fond bleu nuit → blanc
const luminance = (hex) => {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export default function TechIcon({ icon, size = 30 }) {
  const brand = SI[icon]
  if (brand) {
    const fill = luminance(brand.hex) < 0.18 ? '#ffffff' : `#${brand.hex}`
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill={fill} aria-hidden="true">
        <path d={brand.path} />
      </svg>
    )
  }
  return <Icon name={icon} size={size} strokeWidth={1.5} />
}
