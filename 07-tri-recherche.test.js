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
  it("Retourne -1 le tableau est vide", () =>{
    expect(rechercheLineaire([], 2)).toEqual(-1)
  })  
})

describe("rechercheDict", () => {
  it("Retourne l'indice du tableau dont la valeur correspond au parametre valeur", () =>{
    expect(rechercheDict([2, 4, 6, 8, 10], 2)).toEqual(0)
  })
  it("Retourne -1 si la valeur est absente du tableau", () =>{
    expect(rechercheDict([2, 4, 6, 8, 10], 1)).toEqual(-1)
  }) 
  it("Retourne -1 si le tableau est vide", () =>{
    expect(rechercheDict([], 1)).toEqual(-1)
  }) 
})

describe("triBulles", () => {
  it("Retourne un nouveau tableau trié dans l'ordre croissant.", () =>{
    expect(triBulles([50, 42, 48, 1, 15])).toEqual([ 1, 15, 42, 48, 50 ])
  })
  it("Retourne un tableau vide si le tableau est vide.", () =>{
    expect(triBulles([], 1)).toEqual([])
  }) 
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
