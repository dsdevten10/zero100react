type DisplayProp = {
    value: string; 
    underValue: string; 
}

export function Display({value, underValue}: DisplayProp){
return (
    <div className="display">
        <p>{value}</p>
        <span className="display-line"></span>
        <p>{underValue}</p>
        </div>

);
}

// quello che voglio e che i numeri che vengono scritti all itnerno del display rimangano salvati nel display 
