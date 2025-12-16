// 1 type 
//2 passing props 
//3 button passing props 
// why why why 

type ButtonProps = {
    onClick: () => void,
    label: string
}


export default function Button({ label, onClick }: ButtonProps) {
    return (

        <>
            <button className="button" onClick={onClick}>{label}</button>
        </>

    );
}
// il button non decide nulla chiama solo la funzione ricevuta 