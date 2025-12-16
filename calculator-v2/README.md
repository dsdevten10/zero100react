## Stato della calcolatrice

previousValue → numero già confermato (null all’inizio)

currentValue → numero digitato o risultato (0 all’inizio)

operator → simbolo dell’operazione (null all’inizio)

## Funzione di calcolo (calculate)

Se input === "C" → reset completo

Se input è un numero → concatena al currentValue

Se input è un operatore (+ - * / %) → salva currentValue in previousValue, reset currentValue, salva operator

Se input === "=" e previousValue e operator presenti → esegui operazione, aggiorna currentValue, reset previousValue e operator

Altrimenti → non fare nulla

## Componenti UI

Button → riceve label e onClick, chiama onClick(label) al click

Display → mostra currentValue e opzionale previousValue + operator

Keypad → array di tasti ["7","8","9","/","4","5","6","*","1","2","3","-","0","%","+","C","="], crea Button per ogni tasto

## Controller React

Usa useState per lo stato della calcolatrice

Funzione handleKeyPress(key) → chiama setState(prev => calculate(prev, key))

Renderizza Display e Keypad, passa handleKeyPress ai pulsanti

## Flusso dati

Utente clicca Button → Keypad → handleKeyPress → calculate → setState → Display aggiornato

## UI/Estetica consigliata

Griglia 4x4 pulsanti

Pulsante C rosso, = verde

Display grande, testo bianco su sfondo scuro

Bordi arrotondati e hover sui pulsanti