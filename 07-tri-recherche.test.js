import { rechercheLineaire, rechercheDict, triBulles, rechercheNative, triNatif, myIncludes, myIndexOf, myStartsWith } from "./07-tri-recherche.js"

// Fichier de test vide — tu écris tout.
// Pour chaque fonction, pense à tester :
// - le cas normal
// - la valeur absente / tableau vide
// - les cas limites (premier élément, dernier élément, un seul élément)

describe("rechercheLineaire", () => {
  it("Retourne l'indice de la valeur dans le tableau", () =>{
    expect(rechercheLineaire([33, 18, 75, 2], 2)).toEqual(3)
  })
  it("Retourne -1 si la valeur est absente", () =>{
    expect(rechercheLineaire([33, 18, 75, 7], 2)).toEqual(-1)
  }) 
})

describe("rechercheDict", () => {
  it.todo("à compléter")
})

describe("triBulles", () => {
  it.todo("à compléter")
})

describe("rechercheNative", () => {
  it.todo("à compléter")
})

describe("triNatif", () => {
  it.todo("à compléter")
})

describe("myIncludes", () => {
  it.todo("à compléter")
})

describe("myIndexOf", () => {
  it.todo("à compléter")
})

describe("myStartsWith", () => {
  it.todo("à compléter")
})
