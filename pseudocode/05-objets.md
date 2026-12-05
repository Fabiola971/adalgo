FULL NAME
VARIABLE
    personne: []
DEBUT
    SI personne.prenom === "" || personne.nom === "" ALORS
        RETOURNER undefined
    FIN SI
    SINON SI personne.prenom && personne.nom === undefined ALORS
        RETOURNER undefined
    FIN SINON SI
        RETOURNER `$personne.prenom $personne.nom`
FIN