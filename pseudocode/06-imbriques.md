TOUS LES PRENOMS
VARIABLE
    personnes: []
    allNames: []
DEBUT
    POUR CHAQUE pers => personnes
        POUR CHAQUE pers.prenoms
            allNames.push(pers.prenoms)
        FIN POUR CHAQUE
    FIN POUR CHAQUE
        RETOURNER allNames
FIN