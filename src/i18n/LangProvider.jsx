import { useCallback, useEffect, useMemo, useState } from 'react'
import fr from './fr'
import en from './en'
import projectsEn from './projects.en'
import { projects as baseProjects } from '../data/projects'
import { LangContext } from './context'

const DICTS = { fr, en }
const KEY = 'portfolio-lang'

function initialLang() {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'fr' || saved === 'en') return saved
  } catch {
    /* stockage indisponible : on continue sans */
  }
  const nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'fr'
  return nav.toLowerCase().startsWith('fr') ? 'fr' : 'en'
}

const get = (obj, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj)
const fill = (str, vars) => (vars ? str.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : `{${k}}`)) : str)

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(initialLang)

  const setLang = useCallback((l) => {
    setLangState(l)
    try {
      localStorage.setItem(KEY, l)
    } catch {
      /* ignoré */
    }
  }, [])

  useEffect(() => {
    const d = DICTS[lang]
    document.documentElement.lang = lang
    document.title = d.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', d.meta.description)
  }, [lang])

  const value = useMemo(() => {
    const dict = DICTS[lang]
    // t('hero.sub') -> chaîne ; t('hero.roles') -> tableau ; t('projects.openProject', { title })
    const t = (path, vars) => {
      const v = get(dict, path)
      return typeof v === 'string' ? fill(v, vars) : v
    }
    const projects = baseProjects.map((p) => {
      const tr = lang === 'en' ? projectsEn[p.id] : null
      return {
        ...p,
        ...(tr || {}),
        online: p.status === 'En ligne',
        statusLabel: p.status === 'En ligne' ? dict.projects.online : dict.projects.wip,
      }
    })
    return { lang, setLang, t, projects }
  }, [lang, setLang])

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}
