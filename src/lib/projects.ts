import { projects, type Project } from '../data/projects'
import { site } from '../data/site'

export const visibleProjects: Project[] = projects.filter((p) => p.approved || site.showUnapprovedProjects)
export const featuredProjects = visibleProjects.filter((p) => p.featured && p.caseStudy)
export const findProject = (slug: string) => featuredProjects.find((p) => p.slug === slug)

export const img = (p: Project, file: string, small = false) =>
  `projects/${p.slug}/${file}${small ? '-sm' : ''}.webp`
