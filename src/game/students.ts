export type StudentId = 'theo' | 'maya' | 'kit'

export type Student = {
  id: StudentId
  name: string
  pronouns: string
}

/** Who the player can teach. Change the names here and the whole game follows. */
export const STUDENTS: Student[] = [
  { id: 'theo', name: 'Theo', pronouns: 'he/him' },
  { id: 'maya', name: 'Maya', pronouns: 'she/her' },
  { id: 'kit', name: 'Kit', pronouns: 'they/them' },
]

export function getStudent(id: StudentId): Student {
  const student = STUDENTS.find((candidate) => candidate.id === id)
  if (!student) throw new Error(`Unknown student: ${id}`)
  return student
}
