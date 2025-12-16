// 1 props 
// 2 passing props 
// 3 creation div 

type DisplayProps = {
    value: string, 
    underValue: string
}

export default function Display({value, underValue}: DisplayProps) {
  return (
<>
<div className="display">
    <p>display</p>
    <div className="value">{value}</div>
    {underValue && <div>{underValue}</div>}
</div>
</>
  );
}
