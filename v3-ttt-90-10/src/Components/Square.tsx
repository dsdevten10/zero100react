export default function Square({value, click}:{value: string | null, click: ()=> void}){
    
return (
<button onClick={click} className="square">{value}</button>
);
}