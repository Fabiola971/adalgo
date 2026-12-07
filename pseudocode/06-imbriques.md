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

TOTAL POINTS
VARIABLE
    etudiantes: []
    studies: []
    tNotes: NUMBER
DEBUT
    POUR i <-- 0 à etudiantes.length
        let element = etudiantes[i];
        let tNotes = 0;
        let tabNotes = etudiantes[i].notes
        POUR j <-- 0 à tabNotes.length
            tNotes = tNotes + tabNotes[j];
        FIN POUR
        studies.push({nom:element.nom, total: tNotes})
    FIN POUR
        return studies
FIN