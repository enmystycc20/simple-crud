type Clients = {
  id: number,
  name: string,
  email: string,
  job: string,
  rate: string,
  isActive: boolean,
}

export const Clients: Clients[] = [
  {id: 1, name: "John Doe1", email: "John.Doe1@gmail.com", job: "Architect", rate:"100", isActive: true},
  {id: 2, name: "John Doe2", email: "John.Doe2@gmail.com", job: "Scientist", rate:"10", isActive: true},
  {id: 3, name: "John Doe3", email: "John.Doe3@gmail.com", job: "Doctor", rate:"89", isActive: false},
  {id: 4, name: "John Doe4", email: "John.Doe4@gmail.com", job: "Musician", rate:"23", isActive: false},
  {id: 5, name: "John Doe5", email: "John.Doe5@gmail.com", job: "Accountant", rate:"79", isActive: true},
]