/**
 * The course structure, and the lesson scripts that fill it.
 *
 * Lessons are authored as Markdown in `content/` and are the source of truth for
 * their own title and subtitle; this module supplies only the ordering and
 * grouping that Markdown cannot express—which topics belong to which module,
 * and in what sequence they should be studied.
 *
 * Use this when you need the course as navigable data: a table of contents, a
 * lesson looked up by id, or the topic that comes next.
 */
import { practiceSheet, sections, type PracticeGroup, type Section } from './lesson-body'

export type { Section }

/** One lesson. A single page, covering one topic from the standard. */
export interface Topic {
  readonly id: string
  readonly title: string
  /** The italic line beneath the title, where the script supplies one. */
  readonly subtitle?: string
  /** The script body, with the title and subtitle removed. */
  readonly markdown: string
  /** The lesson's own headings, for navigating within a long page. */
  readonly sections: readonly Section[]
  /** The lesson's practice sets, each under the headings it was written beneath. */
  readonly practice: readonly PracticeGroup[]
}

/** A group of related topics within a subject. */
export interface Module {
  readonly id: string
  readonly title: string
  /** The framing that holds the module's topics together, if any. */
  readonly blurb?: string
  readonly topics: readonly Topic[]
}

/** One NCEA achievement standard, and the modules it has been divided into. */
export interface Subject {
  readonly id: string
  readonly title: string
  /** The standard's number, e.g. `AS91261`. */
  readonly standard: string
  /** Whether the standard is sat as an exam or assessed internally. */
  readonly assessment: 'external' | 'internal'
  readonly modules: readonly Module[]
}

/** A module together with the subject it sits in. */
export interface ModuleLocation {
  readonly subject: Subject
  readonly module: Module
}

/** A topic together with the module and subject it sits in. */
export interface TopicLocation {
  readonly subject: Subject
  readonly module: Module
  readonly topic: Topic
}

interface ModuleSpec {
  readonly id: string
  readonly title: string
  readonly blurb?: string
  /** Paths relative to `content/`, in study order. */
  readonly files: readonly string[]
}

interface SubjectSpec {
  readonly id: string
  readonly title: string
  readonly standard: string
  readonly assessment: 'external' | 'internal'
  readonly modules: readonly ModuleSpec[]
}

const STRUCTURE: readonly SubjectSpec[] = [
  {
    id: 'mechanics',
    title: 'Mechanics',
    standard: 'AS91171',
    assessment: 'external',
    modules: [
      {
        id: 'introduction',
        title: 'Introduction',
        blurb:
          'What the standard covers, how the three modules build on each other, ' +
          'and a list of everything in it.',
        files: ['mechanics/m-intro.md', 'mechanics/m-contents.md'],
      },
      {
        id: 'motion',
        title: 'Module A—Motion',
        blurb:
          'Describing movement with distance, velocity and acceleration: ' +
          'motion in a straight line, free fall, and the flight of a projectile.',
        files: [
          'mechanics/a1-motion-in-a-straight-line.md',
          'mechanics/a2-projectile-motion.md',
        ],
      },
      {
        id: 'force',
        title: 'Module B—Force',
        blurb:
          'What forces do: accelerate things, balance each other, turn things, ' +
          'hold things on circles, and stretch springs.',
        files: [
          'mechanics/b1-force-and-acceleration.md',
          'mechanics/b2-equilibrium.md',
          'mechanics/b3-circular-motion.md',
          'mechanics/b4-springs.md',
        ],
      },
      {
        id: 'momentum-and-energy',
        title: 'Module C—Momentum and energy',
        blurb:
          'The two quantities that are conserved: momentum in collisions, and ' +
          'energy as it changes form between height, speed and a stretched spring.',
        files: [
          'mechanics/c1-momentum-and-impulse.md',
          'mechanics/c2-conservation-of-momentum.md',
          'mechanics/c3-work-energy-and-power.md',
        ],
      },
    ],
  },
  {
    id: 'waves',
    title: 'Waves',
    standard: 'AS91170',
    assessment: 'external',
    modules: [
      {
        id: 'introduction',
        title: 'Introduction',
        blurb:
          'What the standard covers, how the two modules build on each other, ' +
          'and a list of everything in it.',
        files: ['waves/w-intro.md', 'waves/w-contents.md'],
      },
      {
        id: 'wave-behaviour',
        title: 'Module A—Wave behaviour',
        blurb:
          'What a wave is, and what happens when one meets a boundary, ' +
          'an opening, or another wave.',
        files: [
          'waves/a1-describing-waves.md',
          'waves/a2-reflection-refraction-and-superposition.md',
          'waves/a3-diffraction-and-interference.md',
        ],
      },
      {
        id: 'light',
        title: 'Module B—Light',
        blurb:
          'Light bending at boundaries and trapped by them, and images formed ' +
          'by curved mirrors and lenses—where, how big, and which way up.',
        files: [
          'waves/b1-refraction-and-snells-law.md',
          'waves/b2-total-internal-reflection.md',
          'waves/b3-curved-mirrors.md',
          'waves/b4-lenses.md',
        ],
      },
    ],
  },
  {
    id: 'electricity',
    title: 'Electricity',
    standard: 'AS91173',
    assessment: 'external',
    modules: [
      {
        id: 'introduction',
        title: 'Introduction',
        blurb:
          'What the standard covers, how the three modules build on each other, ' +
          'and a list of everything in it.',
        files: ['electricity/e-intro.md', 'electricity/e-contents.md'],
      },
      {
        id: 'electric-fields',
        title: 'Module A—Electric fields',
        blurb:
          'The uniform field between charged plates: the force it puts on a ' +
          'charge, and the energy a charge gains or loses crossing it.',
        files: [
          'electricity/a1-the-uniform-electric-field.md',
          'electricity/a2-energy-in-the-field.md',
        ],
      },
      {
        id: 'dc-circuits',
        title: 'Module B—DC circuits',
        blurb:
          'Current, voltage and resistance, and how they behave in series, in ' +
          'parallel, and in the combined circuits the examination sets.',
        files: [
          'electricity/b1-current-voltage-and-resistance.md',
          'electricity/b2-series-and-parallel-circuits.md',
          'electricity/b3-power-and-energy.md',
        ],
      },
      {
        id: 'electromagnetism',
        title: 'Module C—Electromagnetism',
        blurb:
          'Magnetic fields pushing on currents and on moving charges, and ' +
          'movement through a field generating a voltage.',
        files: [
          'electricity/c1-the-motor-effect.md',
          'electricity/c2-charges-in-magnetic-fields.md',
          'electricity/c3-electromagnetic-induction.md',
        ],
      },
    ],
  },
]

const SOURCES = import.meta.glob('../../content/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const TITLE = /^#\s+(.+)$/m
const SUBTITLE = /^\*([^*].*)\*$/m

/**
 * Builds a topic from its script, taking the title and subtitle from the
 * Markdown itself so that they are stated in exactly one place.
 */
function readTopic(file: string): Topic {
  const source = SOURCES[`../../content/${file}`]
  if (source === undefined) throw new Error(`No lesson script at content/${file}`)

  const title = TITLE.exec(source)
  const subtitle = SUBTITLE.exec(source)

  let markdown = source
  if (title) markdown = markdown.replace(title[0], '')
  if (subtitle) markdown = markdown.replace(subtitle[0], '')
  markdown = markdown.replace(/^\s*---\s*$/m, '').trim()

  return {
    id: file.replace(/^.*\//, '').replace(/\.md$/, ''),
    title: title ? title[1].trim() : file,
    subtitle: subtitle?.[1].trim(),
    markdown,
    sections: sections(markdown),
    practice: practiceSheet(markdown),
  }
}

export const SUBJECTS: readonly Subject[] = STRUCTURE.map((subject) => ({
  ...subject,
  modules: subject.modules.map((module) => ({
    id: module.id,
    title: module.title,
    blurb: module.blurb,
    topics: module.files.map(readTopic),
  })),
}))

/** Every topic in study order, flattened across modules and subjects. */
export const TOPIC_ORDER: readonly TopicLocation[] = SUBJECTS.flatMap((subject) =>
  subject.modules.flatMap((module) =>
    module.topics.map((topic) => ({ subject, module, topic })),
  ),
)

/** Locates a topic by id, or returns undefined if no such topic exists. */
export function findTopic(id: string): TopicLocation | undefined {
  return TOPIC_ORDER.find((entry) => entry.topic.id === id)
}

/**
 * Locates a module by its subject and its own id, or returns undefined if there
 * is no such module. Module ids are unique only within a subject, so both are
 * needed to name one.
 */
export function findModule(subjectId: string, moduleId: string): ModuleLocation | undefined {
  const subject = SUBJECTS.find((entry) => entry.id === subjectId)
  const module = subject?.modules.find((entry) => entry.id === moduleId)
  return subject && module ? { subject, module } : undefined
}

/**
 * The topics either side of the given one in study order, for onward
 * navigation. Either may be undefined at the ends of the course.
 */
export function neighbours(id: string): {
  previous?: TopicLocation
  next?: TopicLocation
} {
  const index = TOPIC_ORDER.findIndex((entry) => entry.topic.id === id)
  if (index < 0) return {}
  return { previous: TOPIC_ORDER[index - 1], next: TOPIC_ORDER[index + 1] }
}
