import useCharacterCount from "./char";
function App() {
    const {message, remaining, warning, handleChange} = useCharacterCount(50);
    return (
        <div>
            <h1>Character Counter</h1>
            <textarea value={message} onChange={handleChange} />
            <p>Total characters typed: {message.length}</p>
            <p>Remaining characters: {remaining}</p>
            {warning && <p style={{color: 'red'}}>Warning: Remaining characters ≤ 10</p>}
        </div>
    );
}
export default App;