import { fullName, filtrerParAge, trierParNom, grouperParVille, statistiques, prixTotal, plusCher } from "./05-objets.js"

// Les fonctions retournent des objets et des tableaux d'objets.
// Utilise .toBe() pour une string, .toEqual() pour un objet ou un tableau.
// Plus d'indications sur les cas — choisis toi-même ce qui est pertinent à tester.

describe("fullName", () => {
  it("retourne le prénom et le nom avec un espace entre les deux", () =>{
    expect(fullName({ prenom: "Ada", nom: "Lovelace" })).toBe("Ada Lovelace")
  })
  it("retourne undefined si le prenom ou le nom sont '' ", () =>{
    expect(fullName({ prenom: "", nom: "Lovelace" })).toBe( undefined)
  })
})


describe("filtrerParAge", () => {
  it("retourne l'objet dont l'age >= ageMin", () =>{
    expect(filtrerParAge([{ nom: "Ada", age: 28 }, { nom: "Alan", age: 17 }], 18)).toEqual([{ nom: "Ada", age: 28 }])
  })
})

describe("trierParNom", () => {
  it.todo("à compléter")
})

// [FACULTATIF]
describe("grouperParVille", () => {
  it.todo("à compléter")
})

// [FACULTATIF]
describe("statistiques", () => {
  it.todo("à compléter")
})

// [FACULTATIF]
describe("prixTotal", () => {
  it.todo("à compléter")
})

// [FACULTATIF]
describe("plusCher", () => {
  it.todo("à compléter")
})
