RECHERCHE LINEAIRE
VARIABLE
    tableau: TABLEAU
    valeur: ENTIER
    i: ENTIER
DEBUT
    POUR i <-- 0 à tableau.length -1
        SI tableau[i] = valeur ALORS    
           RETOURNER i
        FIN SI
    FIN POUR
        RETOURNER -1
FIN

RECHERCHE DICHOTOMIQUE
VARIABLE
    tableau: []
    valeur, gauche, droite, milieu: ENTIER
DEBUT
    gauche = 0
    droite = tableau.length -1
    
    TANT QUE gauche < droite
        milieu = (gauche + droite / 2)
        SI tableau[milieu] = valeur ALORS
            RETOURNER milieu
        SINON SI tableau[milieu] < valeur
            gauche ← milieu + 1
        SINON
            droite ← milieu - 1
        FIN SI
    FIN TANT QUE
        RETOURNER -1
FIN

