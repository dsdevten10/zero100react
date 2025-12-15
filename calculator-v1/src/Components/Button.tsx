type ButtonProps = {
    onClick: () => void; // funzione da eseguire on click 
    label: string;  // testo del pulsante 
    extraClass?: string; // opzionale per stili speciali 
}


export function Button({ onClick, label , extraClass}: ButtonProps) {
    // 
    const style = label === "=" ? { backgroundColor: "darkgreen", color: "white" }
        : label === "C" ? { backgroundColor: "red", color: "white" }
            : {}

    return (
        <button onClick={onClick}
            className={`button ${extraClass ? extraClass : ""}`}
            style={style}>
            {label}
            </button>
    );
}