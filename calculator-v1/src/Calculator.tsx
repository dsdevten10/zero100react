import Keypad from "./Components/Keypad";
import { Display } from "./Components/Display";
import { useState } from "react";
import { calculationModel } from "./Model/calculationModel"

export default function Calculator() {

    // state unica fonte di verita 
    const [expression, setExpression] = useState<string>("");// valore principale renderizzato 
    const [story, setStory] = useState<string>("") // storia delle operazioni 
    const [justCalculate , setJustCalculate] = useState<boolean>(false) // 
    //CONTROLLER gestisce l input da keypad 
    const handleKeyPress = (key: string) => {

        if(justCalculate){
            setExpression(""); 
            setStory(""); 
            setJustCalculate(false); // resetta il flag
        }


        if (key === "C") { // pulizia reset completo 
            setExpression("");
            setStory("");
            setJustCalculate(false); 
            return;
        }

        if (key === "=") { // calcolo 
            if (!expression) return; // esce dalla funzione 
            const result = (calculationModel(expression));
            setExpression(result);
            setStory(prev => prev + "=" + result) // aggiorna storia
            setJustCalculate(true); 
            return;
        }

   

        //concatenazione semplice 
        setExpression(prev => prev + key)
        setStory(prev => prev + key)

   
    }

    return (
        <div className="container-main">
            <h1>CALCULATOR</h1>
            <Display value={expression} underValue={story} />
            <Keypad onKeyPress={handleKeyPress} />
        </div>
    );
}

// display >> sta passando value = stringa sono i numeri 