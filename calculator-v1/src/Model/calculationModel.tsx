export function calculationModel(expression:string): string{
    try {
        return String(eval(expression))
    } catch (error) {
        return "Error"
    }

}

//export > rende la funzione disponibile in altri file 
// accetta parametro tipo stringa 
// :string{} la funzione restituisce una stringa 

// eval prende la stringa e la esegue come javascript 
// se eval rende un errore catch rende un errore 