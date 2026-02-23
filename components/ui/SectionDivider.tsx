export interface SectionDividerProps {
  title: string
  id?: string
}

export function SectionDivider({ title, id }: SectionDividerProps) {
  return (
    <div className="mb-16" id={id}>
      <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-gray-100 mb-4">
        {title}
      </h2>
      <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
    </div>
  )
}
