MAXIMUM
VARIABLES
    tableau: []
    max:
DEBUT
    max = tab[0]
    POUR i ← 1 à tableau.length
        SI tab[i] > max ALORS
            max = tab[i]
        FIN SI
    FIN POUR
        RETOURNER max
FIN

MINIMUM
VARIABLES
    tableau: []
    max:
DEBUT
    min = tableau[0]
    POUR i ← 1 à tableau.length
        SI tableau[i] < min ALORS
            min = tableau[i]
        FIN SI
    FIN POUR
        RETOURNER min
FIN

CONTIENT
VARIABLE
    tableau: []
    valeur: ENTIER
DEBUT
    POUR i ← 0 à tableau.length
        SI tableau[i] === valeur ALORS
            RETOUNER true
        FIN SI
        SINON SI valeur === undefined ALORS
            RETOURNER false
        FIN SINON SI
        SINON SI tableau.length === 0 ALORS
            RETOURNER false
        FIN SINON SI
    FIN POUR
        REOURNER FALSE
FIN

COMPTER
VARIABLE
    tableau: []
    nobre: ENTIER;
DEBUT
    nbre = 0
    POUR CHAQUE t => tableau
        SI t === valeur ALORS
            nbre ++
        FIN SI
    FIN POUR CHAQUE
FIN

INVERSER
VARIABLE
    tableau: []
    verse: []
DEBUT
    verse[]
    POUR i ← tableau.length à 0
        verse.push(tableau[i])
    FIN POUR
        RETOURNER verse
FIN
