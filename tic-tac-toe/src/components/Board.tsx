import Square from "./Square";

export default function Board({ xIsNext, squares, onPlay }: { xIsNext: boolean; squares: (string | null)[]; onPlay: (squares: (string | null)[]) => void }) {

    function handleClick(i) {
        if (calculateWinner(squares) || squares[i]) { // se c e un vincitore esce dalla funzione 
            return; // return interrompe la funzione 
        }
        const nextSquares = squares.slice(); // creo una copia dell array 

        if (xIsNext) { // se e true 
            nextSquares[i] = "X"; // voglio che questo sia X  updating the array to the first index square
        } else {
            nextSquares[i] = "O";
        }
        onPlay(nextSquares);
       
    }

    // calculate the winner 
    const winner = calculateWinner(squares);
    let status;
    if (winner) {
        status = "Winner is:" + winner;
    } else {
        status = "Next player:" + (xIsNext ? "X" : "O");
    }




    return (
        <>
            <div className="status">{status}</div>
            <div className="box-board">
                <div className="board-row">
                    <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
                    <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
                    <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
                </div>
                <div className="board-row">
                    <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
                    <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
                    <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
                </div>
                <div className="board-row">
                    <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
                    <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
                    <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
                </div>
            </div>
        </>
    );
}

// calculate the winner or before or after Board function 
function calculateWinner(squares: (string | null)[]): string | null {
    // "lines" rappresenta tutte le combinazioni possibili che portano a una vittoria.
    // Ogni sotto-array contiene 3 indici della griglia 3x3.
    // Se in quelle 3 celle c'è lo stesso simbolo (X o O), allora abbiamo un vincitore.
    const lines = [
        [0, 1, 2], // prima riga
        [3, 4, 5], // seconda riga
        [6, 7, 8], // terza riga
        [0, 3, 6], // prima colonna
        [1, 4, 7], // seconda colonna
        [2, 5, 8], // terza colonna
        [0, 4, 8], // diagonale principale
        [2, 4, 6]  // diagonale opposta
    ];

    // Scorriamo ciascuna possibile combinazione vincente
    for (let i = 0; i < lines.length; i++) {

        // destrutturiamo l'array per ottenere i 3 indici a,b,c
        // Esempio: [0, 1, 2] diventa a=0, b=1, c=2
        const [a, b, c] = lines[i];

        // Controllo intelligente per determinare un vincitore:
        // 1. squares[a] esiste? (cioè non è null o undefined)
        //    Questo evita di considerare linee vuote
        // 2. squares[a] === squares[b]
        // 3. squares[a] === squares[c]
        //    Se le tre caselle contengono lo stesso simbolo (X o O), c'è un vincitore.
        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {

            // Ritorniamo il simbolo del vincitore: "X" o "O"
            console.log("The winner is:" + squares[a])
            return squares[a];
        }
    }

    // Se nessuna combinazione è vincente, ritorniamo null
    return null;
}