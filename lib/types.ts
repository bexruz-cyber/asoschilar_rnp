export type FormData = {
  [key: string]: number | Date | undefined
  submissionDate: Date
}

export type TabConfig = {
  id: string
  title: string
  fields: { name: string; label: string }[]
}

export type UserConfig = {
  name: string
  path: string
}
