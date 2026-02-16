import TemperatureConverter from "./Question3";
import TempreatureInput from "./Chid3";
function App() {
  const {celcius, setCelsius, fahrenheit, setFahrenheit} = TemperatureConverter();
  return (
    <div>
      <h1>Temperature Converter</h1>
      <TempreatureInput label="Celsius" value={celcius} onChange={setCelsius} />
      <TempreatureInput label="Fahrenheit" value={fahrenheit} onChange={setFahrenheit} />
    </div>
  );
}
export default App;