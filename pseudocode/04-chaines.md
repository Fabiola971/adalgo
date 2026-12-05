INVERSER CHAINES
VARIABLES
    chaine: STRING
DEBUT
    chaine.split.reverse.join()
    RETOURNER chaine
FIN

PALINDROME
VARIABLE
    chaine: STRING
    palind:
DEBUT
    palind = chaine.split.reverse.join()
    SI chaine = palind ALORS
        RETOURNER true
    FIN SINON
        RETOURNER false
FIN

COMPTER VOYELLES
VARIABLE
    chaine: []
    voyelles:STRING
    j:ENTIER

DEBUT
    POUR i ← 0 à tableau.length
        SI voyelles.includes(chaine[i]) ALORS
            j++
        FIN SI
    FIN POUR
FIN