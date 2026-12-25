import {
  Briefcase,
  Code,
  FileText,
  FolderOpen,
  Heart,
  Languages,
  Link as LinkIcon,
  MapPin,
  Rocket,
  User,
  type LucideIcon,
} from 'lucide-react'

export interface AdminSection {
  to: string
  label: string
  icon: LucideIcon
}

export const VISIBLE_SECTIONS: AdminSection[] = [
  { to: '/admin/personal-info', label: 'Infos personnelles', icon: User },
  { to: '/admin/education', label: 'Parcours', icon: MapPin },
  { to: '/admin/projects', label: 'Projets', icon: Rocket },
  { to: '/admin/social-links', label: 'Réseaux sociaux', icon: LinkIcon },
  { to: '/admin/blog', label: 'Blog', icon: FileText },
]

export const HIDDEN_SECTIONS: AdminSection[] = [
  { to: '/admin/experiences', label: 'Expériences', icon: Briefcase },
  { to: '/admin/skill-categories', label: 'Catégories', icon: FolderOpen },
  { to: '/admin/skills', label: 'Compétences', icon: Code },
  { to: '/admin/soft-skills', label: 'Savoir-être', icon: Heart },
  { to: '/admin/languages', label: 'Langues', icon: Languages },
]

export const ADMIN_SECTION_GROUPS = [
  { title: 'Affiché sur le site', sections: VISIBLE_SECTIONS },
  { title: 'Non affiché sur le site', sections: HIDDEN_SECTIONS },
]
