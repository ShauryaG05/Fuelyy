import { useState } from 'react';

/** Password field with a button to show what was typed. Extra props go to the input. */
export function PasswordInput({ id, label, ...props }) {
  const [isShown, setIsShown] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="label">
          {label}
        </label>
        <button
          type="button"
          aria-controls={id}
          aria-pressed={isShown}
          onClick={() => setIsShown((shown) => !shown)}
          className="btn-text"
        >
          Show password
        </button>
      </div>
      <input {...props} id={id} type={isShown ? 'text' : 'password'} className="input" />
    </div>
  );
}

export default PasswordInput;
