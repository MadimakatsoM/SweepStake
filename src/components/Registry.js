export default function Register({ onRegister }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Logic to save user to your database goes here
    onRegister(); 
  };
  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Enter Username" required />
      <button type="submit">Register to Play</button>
    </form>
  );
}