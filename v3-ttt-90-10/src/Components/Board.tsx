import { useState } from "react";
import Square from "./Square";
export default function Board() {

    const [isNext, setIsNext] = useState(true)
    const [squares, setSquares] = useState(Array(9).fill(null))


    function handleClick(i: number) {
        
        const arrayCopy = squares.slice();
        // esci dalla funzione se il componente ha gia un dato 
        if( squares[i] || theWinnerIs(squares)){
            return 
        }

        if (isNext) {
            arrayCopy[i] = "X"
        } else {
            arrayCopy[i] = "O"
        }
        console.log(arrayCopy)

        setSquares(arrayCopy) // quando voglio aggiornare 
        setIsNext(!isNext)
    }
    return (
        <>
            <div className="box-board">
                <div className="bord-row">
                    <Square value={squares[0]} click={() => handleClick(0)} />
                    <Square value={squares[1]} click={() => handleClick(1)} />
                    <Square value={squares[2]} click={() => handleClick(2)} />
                </div>
                <div className="bord-row">
                    <Square value={squares[3]} click={() => handleClick(3)} />
                    <Square value={squares[4]} click={() => handleClick(4)} />
                    <Square value={squares[5]} click={() => handleClick(5)} />
                </div>
                <div className="bord-row">
                    <Square value={squares[6]} click={() => handleClick(6)} />
                    <Square value={squares[7]} click={() => handleClick(7)} />
                    <Square value={squares[8]} click={() => handleClick(8)} />
                </div>
            </div>
        </>
    );
}

function theWinnerIs(squares: (string | null)[]){
    const lines = [ // regole del gioco 
        [0, 1, 2], 
        [3, 4, 5], 
        [6, 7, 8], 
        [0, 3, 6], 
        [1, 4, 7], 
        [2, 5, 8], 
        [0, 4, 8], 
        [2, 4, 6]

    ];
    // creiamo un ciclo loop prova ogni riga 
    for(let i = 0; i < lines.length ; i++){
        const [a, b, c] = lines[i]; // destructuring ogni linea 
        if(squares[a] && squares[a] === squares[b] && squares[a] === squares[c]){
            return squares[a] // return a winner base on the squares X or O completed 
        }
    }
    
return null // risultato finale se non e completata 
}