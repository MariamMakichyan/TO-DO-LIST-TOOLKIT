import type { ChangeEvent, FC } from "react";

type Props = {
  text: string;
  setText: (value: string) => void;
  onAdd: () => void;
};

const Input: FC<Props> = ({ text, setText, onAdd }) => {
  return (
    <div className="input-box">
      <input
        value={text}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          setText(e.target.value)
        }
        placeholder="Write todo..."
      />

      <button onClick={onAdd}>+</button>
    </div>
  );
};

export default Input;
