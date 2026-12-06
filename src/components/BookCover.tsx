function titleClass(title: string): string {
  if (title.length > 42) return 'cover-title is-long'
  if (title.length > 28) return 'cover-title is-medium'
  return 'cover-title'
}

export default function BookCover({
  title,
  author,
  year,
  tone,
  decorative = false,
}: {
  title: string
  author: string
  year?: number
  tone: number
  decorative?: boolean
}) {
  return (
    <span className="cover" data-tone={tone} aria-hidden={decorative ? true : undefined}>
      <span className="cover-year">{year ?? ''}</span>
      <span className={titleClass(title)}>{title}</span>
      <span className="cover-author">{author}</span>
    </span>
  )
}
