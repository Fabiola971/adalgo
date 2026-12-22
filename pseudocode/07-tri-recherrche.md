RECHERCHE LINEAIRE
VARIABLE
    tableau: TABLEAU
    valeur: ENTIER
    i: ENTIER
DEBUT
    POUR i <-- 0 à tableau.length
        SI tableau[i] = valeur ALORS    
           RETOURNER i
        FIN SI
    FIN POUR
        RETOURNER -1
FIN
