import { Button } from "./Button";

type KeypadProps = {
    onKeyPress: (key: string) => void; 
}

export default function Keypad({onKeyPress}: KeypadProps) {

    // rows vogliamo piu arrays all interno di un array rows 
    const rows: string[][]=[
        ["7", "8", "9", "/"],
        ["4", "5", "6", "*"],
        ["1", "2", "3", "-"],
        ["C", "0", ".", "+"]
    ];

    return (
        <>
       <div className="keypad-container">
        {rows.map((row, i)=> (
            <div className="keypad-row">
                {row.map((key)=> (
                    <Button key={key} label={key} onClick={()=> onKeyPress(key)}/>
                ))}
            </div>
        ))}

        <div className="keypad-row">
            <Button 
            label="=" 
            onClick={()=> onKeyPress("=")}
            extraClass="button-equal-large"
                />
        </div>
       </div>
        </>
    );
}