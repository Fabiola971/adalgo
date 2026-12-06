import { tousLesPrenoms, totalPoints, aMaitriseCompetence, projetsEnRetard, resumePromo } from "./06-imbriques.js"

// À ce stade tu sais écrire des tests complets.
// Écris tes propres describe et it pour chaque fonction.
// Pense aux cas limites : tableau vide, aucun résultat, un seul élément.

describe("tousLesPrenoms", () => {
  it("retourne tous les prénoms de l'objet dans un tableau unique", ()=>{
  expect(tousLesPrenoms({ nom: "Lovelace", prenoms: ["Ada", "Augusta"] },
  { nom: "Hopper", prenoms: ["Grace"] })).toEqual(["Ada", "Augusta", "Grace"])
  })

})

describe("totalPoints", () => {
  it.todo("à compléter")
})

describe("aMaitriseCompetence", () => {
  it.todo("à compléter")
})

describe("projetsEnRetard", () => {
  it.todo("à compléter")
})

describe("resumePromo", () => {
  it.todo("à compléter")
})
