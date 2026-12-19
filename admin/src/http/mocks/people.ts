const FIRST_NAMES = [
  "Ana", "Bruno", "Carla", "Diego", "Elisa", "Felipe", "Gabriela", "Hugo",
  "Isabela", "João", "Karen", "Lucas", "Marina", "Nicolas", "Olívia", "Pedro",
  "Quésia", "Rafael", "Sofia", "Thiago",
]

const LAST_NAMES = [
  "Almeida", "Barbosa", "Cardoso", "Dias", "Esteves", "Ferreira", "Gomes",
  "Henrique", "Lima", "Machado", "Nogueira", "Oliveira", "Pereira", "Ribeiro",
  "Santos", "Teixeira",
]

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
}

export function makeMockPerson(index: number) {
  const firstName = FIRST_NAMES[index % FIRST_NAMES.length]
  const lastName = LAST_NAMES[(index * 7) % LAST_NAMES.length]

  return {
    id: `user-${index + 1}`,
    name: `${firstName} ${lastName}`,
    email: `${normalize(firstName)}.${normalize(lastName)}${index + 1}@example.com`,
  }
}
