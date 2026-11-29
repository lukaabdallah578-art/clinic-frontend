function Button({ buttonLabel, action }) {
  return <button onClick={action}>{buttonLabel}</button>;
}

export default Button;