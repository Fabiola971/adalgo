// Chapitre 07 — Tri et recherche
// Notions : O(n) vs O(n²), algorithmes classiques, fonctions natives
// Exos 1 à 3 obligatoires — Exos 4 à 6 facultatifs

/**
 * Retourne l'indice de la valeur dans le tableau, ou -1 si absente.
 * Sans .indexOf().
 */
export const rechercheLineaire = (tableau, valeur) => { 
  /* à compléter */ 
  for (let index = 0; index < tableau.length; index++) {
    if(tableau[index] === valeur){
      return index;
    }
  }
  return -1
}
console.log(rechercheLineaire([33, 18, 75, 2], 2));
console.log(rechercheLineaire([33, 18, 75, 7], 2));
console.log(rechercheLineaire([], 2));

/**
 * Recherche dichotomique sur un tableau TRIÉ.
 * Retourne l'indice ou -1.
 */
export const rechercheDict = (tableau, valeur) => { 
  /* à compléter */ 
  let gauche = 0;
  let droite = tableau.length - 1;

  while (gauche <= droite) {
    const milieu = Math.floor((gauche + droite) / 2);
    if (tableau[milieu] === valeur) return milieu;
    if (tableau[milieu] < valeur) gauche = milieu + 1;
    else droite = milieu - 1;
  }
  return -1
}
console.log(rechercheDict([2, 4, 6, 8, 10], 2));
console.log(rechercheDict([2, 4, 6, 8, 10], 10));
console.log(rechercheDict([2, 4, 6, 8, 10], 1));
console.log(rechercheDict([], 10));



/**
 * Tri à bulles. Retourne un nouveau tableau trié.
 * Ne modifie pas le tableau original.
 */
export const triBulles = (tableau) => { 
  /* à compléter */
  const result = [...tableau];
  for (let index = 0; index < result.length; index++) {
    for(let t = 0; t < result.length - index - 1 ; t++){
      if (result[t] > result[t + 1]) {
          const temp = result[t];
          result[t] = result[t + 1];
          result[t + 1] = temp;
      }
    }
  }
  console.log(result);
  return result;
}
triBulles([50, 42, 48, 1, 15]);
triBulles([48, 1, 15])
triBulles([]);
triBulles();

/**
 * [FACULTATIF] Génère un tableau aléatoire de taille éléments,
 * mesure ,le temps de rechercheLineaire vs rechercheDict
 * avec console.time / console.timeEnd.
 * Pas de test Jest — c'est une exploration.
 */
/**
 * [FACULTATIF] Génère un tableau aléatoire de taille éléments,
 * mesure le temps de rechercheLineaire vs rechercheDict
 * avec console.time / console.timeEnd.
 * Pas de test Jest pour cet exercice — c'est une exploration.
 * @param {number} taille
 */
export const comparerTemps = (taille) => {
  // à compléter
}

/**
 * [FACULTATIF] Refaire les exo 1 et 3 avec les fonctions natives
 * .indexOf() et .sort(). Comparer les deux versions en commentaire.
 */
export const rechercheNative = (tableau, valeur) => { /* à compléter */ }
// [FACULTATIF]
/**
 * [FACULTATIF]
 */
export const triNatif         = (tableau)         => { /* à compléter */ }

/**
 * [FACULTATIF] Réimplémenter les méthodes natives sans les utiliser.
 */
export const myIncludes  = (tableau, valeur)  => { /* à compléter */ }
// [FACULTATIF]
/**
 * [FACULTATIF]
 */
export const myIndexOf   = (tableau, valeur)  => { /* à compléter */ }
// [FACULTATIF]
/**
 * [FACULTATIF]
 */
export const myStartsWith = (chaine, prefixe) => { /* à compléter */ }
