import { useState } from 'react'
import { PROJECTS } from '../data/projects'
import ProjectCard from './ProjectCard.jsx'

const UNITS = ['All', 'Unit I', 'Unit II', 'Unit III', 'Unit V']

const ProjectGrid = () => {
  const [selectedUnit, setSelectedUnit] = useState('All')

  const visibleProjects =
    selectedUnit === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.unit === selectedUnit)

  return (
    <section className="mx-auto max-w-4xl px-5 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Projects ({visibleProjects.length})
        </span>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter projects by unit">
          {UNITS.map((unit) => {
            const active = selectedUnit === unit
            return (
              <button
                key={unit}
                type="button"
                onClick={() => setSelectedUnit(unit)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900'
                }`}
              >
                {unit}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}

export default ProjectGrid
