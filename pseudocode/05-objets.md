FULL NAME
VARIABLE
    personne: []
DEBUT
    SI personne.prenom === "" || personne.nom === "" ALORS
        RETOURNER undefined
    FIN SI
        RETOURNER `$personne.prenom $personne.nom`
FIN

FILTRER PAR AGE