import {
  Bike,
  Building,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  Droplets,
  ExternalLink,
  GraduationCap,
  HeartPulse,
  IdCard,
  Images,
  Landmark,
  Languages,
  Layers,
  LockKeyhole,
  Radar,
  ScanFace,
  Shield,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Store,
  Stethoscope,
  Terminal,
  Truck,
  Wallet,
  Workflow,
  X,
} from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { portfolio, type Project, type ProjectCategory, type ProjectShot } from '../data/portfolio.ts'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.ts'
import { cn, isTodo, mediaSrc } from '../lib/utils.ts'
import { Button } from './ui/Button.tsx'
import { Reveal } from './ui/Reveal.tsx'
import { Section } from './ui/Section.tsx'
import { Tag, TodoText } from './ui/Tag.tsx'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'automation', label: 'Automation' },
] as const

type FilterId = (typeof filters)[number]['id']

const previewCount = 15
const descriptionWordLimit = 50

function descriptionWords(project: Project): string[] {
  return [project.summary, ...(project.details ?? [])]
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
}

function ReadMoreButton({
  expanded,
  title,
  onToggle,
}: {
  expanded: boolean
  title: string
  onToggle: () => void
}) {
  const label = expanded ? 'Show less' : 'Read more...'
  return (
    <button
      type="button"
      className="relative z-20 cursor-pointer text-sm font-semibold text-accent-text"
      aria-expanded={expanded}
      aria-label={`${label} about ${title}`}
      onClick={onToggle}
    >
      {label}
    </button>
  )
}

function ProjectDescription({
  project,
  expanded,
  onToggle,
}: {
  project: Project
  expanded: boolean
  onToggle: () => void
}) {
  const words = descriptionWords(project)
  const truncated = words.length > descriptionWordLimit
  const showFull = !truncated || expanded

  if (!showFull) {
    return (
      <p className="mt-2 text-muted">
        <TodoText value={words.slice(0, descriptionWordLimit).join(' ')} />{' '}
        <ReadMoreButton expanded={false} title={project.title} onToggle={onToggle} />
      </p>
    )
  }

  return (
    <>
      <p className="mt-2 text-muted">
        <TodoText value={project.summary} />
      </p>
      {project.details && project.details.length > 0 ? (
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted">
          {project.details.map((line) => (
            <li key={line}>
              <TodoText value={line} />
            </li>
          ))}
        </ul>
      ) : null}
      {truncated ? (
        <p className="mt-3">
          <ReadMoreButton expanded title={project.title} onToggle={onToggle} />
        </p>
      ) : null}
    </>
  )
}

const visuals: Record<string, { icon: typeof Layers; wash: string }> = {
  enrg: {
    icon: Layers,
    wash: 'radial-gradient(circle at 18% 20%, rgba(34,211,238,0.55), transparent 52%), linear-gradient(155deg, #101828, #1e1b4b)',
  },
  'enrg-ios': {
    icon: Smartphone,
    wash: 'radial-gradient(circle at 20% 18%, rgba(34,211,238,0.5), transparent 48%), linear-gradient(160deg, #0f172a, #164e63)',
  },
  'enrg-android': {
    icon: Smartphone,
    wash: 'radial-gradient(circle at 78% 22%, rgba(52,211,153,0.45), transparent 48%), linear-gradient(160deg, #052e16, #111827)',
  },
  nsmartrac: {
    icon: Radar,
    wash: 'radial-gradient(circle at 80% 16%, rgba(129,140,248,0.55), transparent 48%), linear-gradient(160deg, #121826, #0f2744)',
  },
  'nsmartrac-ios': {
    icon: Smartphone,
    wash: 'radial-gradient(circle at 24% 20%, rgba(129,140,248,0.5), transparent 48%), linear-gradient(160deg, #172554, #111827)',
  },
  'lead-gen': {
    icon: Workflow,
    wash: 'radial-gradient(circle at 30% 80%, rgba(52,211,153,0.4), transparent 50%), linear-gradient(160deg, #10221c, #172033)',
  },
  'facelock-authenticator': {
    icon: LockKeyhole,
    wash: 'radial-gradient(circle at 22% 18%, rgba(34,211,238,0.45), transparent 48%), linear-gradient(160deg, #111827, #1e1b4b)',
  },
  'facelock-authenticator-android': {
    icon: LockKeyhole,
    wash: 'radial-gradient(circle at 75% 20%, rgba(52,211,153,0.42), transparent 48%), linear-gradient(160deg, #052e16, #1e1b4b)',
  },
  'facelock-reader': {
    icon: ScanFace,
    wash: 'radial-gradient(circle at 78% 24%, rgba(129,140,248,0.5), transparent 46%), linear-gradient(160deg, #0f172a, #312e81)',
  },
  'facelock-reader-android': {
    icon: ScanFace,
    wash: 'radial-gradient(circle at 22% 78%, rgba(52,211,153,0.4), transparent 48%), linear-gradient(160deg, #042f2e, #312e81)',
  },
  web2application: {
    icon: ShoppingBag,
    wash: 'radial-gradient(circle at 78% 22%, rgba(129,140,248,0.45), transparent 46%), linear-gradient(160deg, #172033, #1c1917)',
  },
  configureterminal: {
    icon: Terminal,
    wash: 'radial-gradient(circle at 30% 80%, rgba(34,211,238,0.35), transparent 50%), linear-gradient(160deg, #0f172a, #134e4a)',
  },
  flexbooker: {
    icon: CalendarClock,
    wash: 'radial-gradient(circle at 70% 20%, rgba(251,191,36,0.4), transparent 48%), linear-gradient(160deg, #1c1917, #172554)',
  },
  dochq: {
    icon: HeartPulse,
    wash: 'radial-gradient(circle at 24% 24%, rgba(244,114,182,0.42), transparent 48%), linear-gradient(160deg, #1f1320, #132033)',
  },
  cazamio: {
    icon: Smartphone,
    wash: 'radial-gradient(circle at 80% 70%, rgba(129,140,248,0.45), transparent 48%), linear-gradient(160deg, #121826, #312e81)',
  },
  cleanwaterstore: {
    icon: Droplets,
    wash: 'radial-gradient(circle at 20% 80%, rgba(34,211,238,0.45), transparent 50%), linear-gradient(160deg, #082f49, #111827)',
  },
  buyisrael: {
    icon: Languages,
    wash: 'radial-gradient(circle at 75% 25%, rgba(129,140,248,0.45), transparent 46%), linear-gradient(160deg, #111827, #1e1b4b)',
  },
  benefact: {
    icon: Shield,
    wash: 'radial-gradient(circle at 22% 20%, rgba(52,211,153,0.4), transparent 48%), linear-gradient(160deg, #10221c, #111827)',
  },
  school: {
    icon: GraduationCap,
    wash: 'radial-gradient(circle at 70% 30%, rgba(251,191,36,0.4), transparent 46%), linear-gradient(160deg, #1c1917, #172554)',
  },
  clinic: {
    icon: Stethoscope,
    wash: 'radial-gradient(circle at 24% 24%, rgba(244,114,182,0.4), transparent 48%), linear-gradient(160deg, #1f1320, #132033)',
  },
  'delivery-food-ride': {
    icon: Bike,
    wash: 'radial-gradient(circle at 78% 22%, rgba(251,191,36,0.42), transparent 48%), linear-gradient(160deg, #1c1917, #134e4a)',
  },
  hris: {
    icon: IdCard,
    wash: 'radial-gradient(circle at 22% 20%, rgba(129,140,248,0.48), transparent 48%), linear-gradient(160deg, #172554, #111827)',
  },
  'elite-erp': {
    icon: Building,
    wash: 'radial-gradient(circle at 24% 78%, rgba(212,175,55,0.4), transparent 48%), linear-gradient(160deg, #1c1917, #134e4a)',
  },
  renta: {
    icon: Store,
    wash: 'radial-gradient(circle at 78% 18%, rgba(1,138,103,0.5), transparent 48%), linear-gradient(160deg, #052e16, #111827)',
  },
  rideco: {
    icon: Truck,
    wash: 'radial-gradient(circle at 22% 20%, rgba(52,211,153,0.5), transparent 48%), linear-gradient(160deg, #052e16, #111827)',
  },
  'wny-payroll': {
    icon: Wallet,
    wash: 'radial-gradient(circle at 78% 20%, rgba(212,175,55,0.42), transparent 48%), linear-gradient(160deg, #1c1917, #111827)',
  },
  'wny-pos': {
    icon: ShoppingCart,
    wash: 'radial-gradient(circle at 24% 24%, rgba(129,140,248,0.5), transparent 48%), linear-gradient(160deg, #172554, #111827)',
  },
  'loan-monitoring-system': {
    icon: Landmark,
    wash: 'radial-gradient(circle at 22% 24%, rgba(52,211,153,0.45), transparent 48%), linear-gradient(160deg, #052e16, #111827)',
  },
}

function ProjectMedia({ project }: { project: Project }) {
  const visual = visuals[project.id] ?? visuals.enrg
  const Icon = visual?.icon ?? Layers
  const src = mediaSrc(project.image)
  const [failed, setFailed] = useState(false)

  if (src && !failed && visual) {
    return (
      <div className="project-media">
        <img
          src={src}
          alt=""
          width={1200}
          height={750}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          onError={() => setFailed(true)}
        />
      </div>
    )
  }

  return (
    <div className="project-media transition duration-500 group-hover:scale-105" style={{ backgroundImage: visual?.wash }}>
      <Icon className="size-12 text-white" strokeWidth={1.5} aria-hidden="true" />
    </div>
  )
}

function ProjectGallery({
  project,
  expanded,
  onOpen,
}: {
  project: Project
  expanded: boolean
  onOpen: (index: number) => void
}) {
  const shots = project.gallery ?? []
  if (shots.length === 0) return null

  if (!expanded) {
    return (
      <button
        type="button"
        className="relative z-20 mt-4 inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-accent-text"
        aria-label={`View ${shots.length} screenshots of ${project.title}`}
        onClick={() => onOpen(0)}
      >
        <Images className="size-4" aria-hidden="true" />
        {shots.length} screenshots
      </button>
    )
  }

  return (
    <ul className="relative z-20 mt-4 grid grid-cols-3 gap-2" aria-label={`${project.title} screenshots`}>
      {shots.map((shot, index) => (
        <li key={shot.src}>
          <button
            type="button"
            className="block w-full cursor-pointer overflow-hidden rounded-md border border-border focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-label={`Open screenshot: ${shot.caption}`}
            onClick={() => onOpen(index)}
          >
            <img
              src={shot.src}
              alt={shot.caption}
              width={1440}
              height={900}
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover transition duration-300 hover:scale-105"
            />
          </button>
        </li>
      ))}
    </ul>
  )
}

function Lightbox({
  title,
  shots,
  index,
  onIndex,
  onClose,
}: {
  title: string
  shots: ProjectShot[]
  index: number
  onIndex: (index: number) => void
  onClose: () => void
}) {
  const shot = shots[index]
  const count = shots.length
  const step = (delta: number) => onIndex((index + delta + count) % count)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onIndex((index + 1) % count)
      if (event.key === 'ArrowLeft') onIndex((index - 1 + count) % count)
    }
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener('keydown', onKey)
    }
  }, [index, count, onClose, onIndex])

  if (!shot) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} screenshots`}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 p-4 sm:p-8"
      onClick={onClose}
    >
      <button
        type="button"
        autoFocus
        className="absolute top-4 right-4 cursor-pointer rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
        aria-label="Close screenshots"
        onClick={onClose}
      >
        <X className="size-5" aria-hidden="true" />
      </button>
      <figure className="flex max-h-full w-full max-w-6xl flex-col items-center" onClick={(event) => event.stopPropagation()}>
        <img
          src={shot.src}
          alt={shot.caption}
          className="max-h-[78vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
        />
        <figcaption className="mt-4 text-center text-sm text-white/85">
          <span className="font-semibold text-white">{title}</span> · {shot.caption}
          <span className="ml-2 text-white/60">
            {index + 1} / {count}
          </span>
        </figcaption>
      </figure>
      {count > 1 ? (
        <>
          <button
            type="button"
            className="absolute top-1/2 left-2 -translate-y-1/2 cursor-pointer rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:left-4"
            aria-label="Previous screenshot"
            onClick={(event) => {
              event.stopPropagation()
              step(-1)
            }}
          >
            <ChevronLeft className="size-6" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:right-4"
            aria-label="Next screenshot"
            onClick={(event) => {
              event.stopPropagation()
              step(1)
            }}
          >
            <ChevronRight className="size-6" aria-hidden="true" />
          </button>
        </>
      ) : null}
    </div>
  )
}

export function Projects() {
  const [filter, setFilter] = useState<FilterId>('all')
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})
  const [viewer, setViewer] = useState<{ id: string; index: number } | null>(null)
  const viewed = viewer ? portfolio.projects.find((project) => project.id === viewer.id) : undefined
  const reduced = usePrefersReducedMotion()
  const matched = portfolio.projects.filter((project) =>
    filter === 'all' ? true : project.categories.includes(filter as ProjectCategory),
  )
  const collapsed = filter === 'all' && !open
  const visible = collapsed ? matched.slice(0, previewCount) : matched
  const canToggle = filter === 'all' && matched.length > previewCount

  return (
    <Section id="projects" eyebrow="Selected work" title="Projects" band>
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {filters.map((item) => {
          const count =
            item.id === 'all'
              ? portfolio.projects.length
              : portfolio.projects.filter((project) => project.categories.includes(item.id)).length
          const selected = filter === item.id
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                if (item.id !== filter) setOpen(false)
                setFilter(item.id)
              }}
              className={cn(
                'cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold',
                selected ? 'border-transparent bg-accent text-on-accent' : 'border-border text-muted hover:text-text',
              )}
            >
              {item.label}
              <span className={cn('ml-2 text-xs', selected ? 'opacity-80' : 'text-muted')}>{count}</span>
            </button>
          )
        })}
      </div>

      {visible.length === 0 ? (
        <p className="text-muted">No projects in this category yet.</p>
      ) : (
        <ul id="project-grid" className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false}>
            {visible.map((project, index) => {
              const placeholder = isTodo(project.summary)
              const primary = project.links[0]
              const card = (
                <article
                  className="surface-card group relative h-full overflow-hidden"
                  data-interactive="true"
                  data-todo={placeholder ? 'true' : 'false'}
                >
                  {primary ? (
                    <a
                      href={primary.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${project.title}, ${primary.label}`}
                      className="absolute inset-0 z-10 rounded-[inherit] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    />
                  ) : null}
                  <div>
                    <ProjectMedia project={project} />
                    <div className="p-6">
                      <div className="mb-3 flex flex-wrap gap-2">
                        {project.featured ? (
                          <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-on-accent">
                            Featured
                          </span>
                        ) : null}
                        {project.inProgress ? (
                          <span className="rounded-full border border-border px-2.5 py-1 text-xs font-medium text-muted">
                            In progress
                          </span>
                        ) : null}
                        {project.finished ? (
                          <span className="rounded-full border border-border px-2.5 py-1 text-xs font-medium text-muted">
                            Finished
                          </span>
                        ) : null}
                        {project.categoryNote ? <Tag>{project.categoryNote}</Tag> : null}
                      </div>
                      <h3 className="text-xl font-semibold text-text">{project.title}</h3>
                      <ProjectDescription
                        project={project}
                        expanded={expanded[project.id] === true}
                        onToggle={() =>
                          setExpanded((current) => ({ ...current, [project.id]: !current[project.id] }))
                        }
                      />
                      <ProjectGallery
                        project={project}
                        expanded={expanded[project.id] === true}
                        onOpen={(shotIndex) => setViewer({ id: project.id, index: shotIndex })}
                      />
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <li key={tag}>
                            <Tag>{tag}</Tag>
                          </li>
                        ))}
                      </ul>
                      {project.links.length > 0 ? (
                        <ul className="relative z-20 mt-5 flex flex-wrap gap-x-4 gap-y-2">
                          {project.links.map((link, linkIndex) => (
                            <li key={link.href}>
                              {linkIndex === 0 ? (
                                <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent-text">
                                  {link.label}
                                  <ExternalLink className="size-3.5" aria-hidden="true" />
                                </span>
                              ) : (
                                <a
                                  href={link.href}
                                  target="_blank"
                                  rel="noreferrer noopener"
                                  className="inline-flex items-center gap-1 text-sm font-semibold text-accent-text"
                                >
                                  {link.label}
                                  <ExternalLink className="size-3.5" aria-hidden="true" />
                                </a>
                              )}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </div>
                </article>
              )
              return (
                <motion.li
                  key={project.id}
                  className="min-w-0"
                  initial={reduced ? false : 'hidden'}
                  animate="shown"
                  exit="hidden"
                  variants={{
                    hidden: { opacity: 0, y: 12, transition: { duration: reduced ? 0 : 0.18 } },
                    shown: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: reduced ? 0 : 0.32,
                        delay: !reduced && index >= previewCount ? (index - previewCount) * 0.04 : 0,
                      },
                    },
                  }}
                >
                  {index < previewCount ? (
                    <Reveal delay={index * 0.06} className="h-full">
                      {card}
                    </Reveal>
                  ) : (
                    card
                  )}
                </motion.li>
              )
            })}
          </AnimatePresence>
        </ul>
      )}
      {canToggle ? (
        <div className="mt-8">
          <Button
            variant="secondary"
            aria-expanded={open}
            aria-controls="project-grid"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? 'Show fewer projects' : 'Show more projects'}
          </Button>
        </div>
      ) : null}
      {viewer && viewed?.gallery ? (
        <Lightbox
          title={viewed.title}
          shots={viewed.gallery}
          index={viewer.index}
          onIndex={(index) => setViewer({ id: viewer.id, index })}
          onClose={() => setViewer(null)}
        />
      ) : null}
    </Section>
  )
}
