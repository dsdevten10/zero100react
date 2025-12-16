import Button from "./Button";

type KeypadProps = {
  onKeyPress: (key: string) => void;
};

export default function Keypad({ onKeyPress }: KeypadProps) {
  const keys = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", "%", "+",
    "C", "="
  ];

  return (
    <div className="keypad">
      {keys.map(key => (
        <Button
          key={key}
          label={key}
          onClick={() => onKeyPress(key)}
        />
      ))}
    </div>
  );
}
