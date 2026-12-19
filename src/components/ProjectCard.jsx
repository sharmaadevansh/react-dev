const ProjectCard = ({ project }) => {
  const { title, unit, description, tags, path } = project

  return (
    <article className="flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-zinc-700">
      <div>
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
            {title}
          </h2>
          <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            {unit}
          </span>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
      </div>

      <div className="mt-5 space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-xs text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
          {path}
        </p>
      </div>
    </article>
  )
}

export default ProjectCard
