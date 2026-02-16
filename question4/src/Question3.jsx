// Problem Statement 3: Temperature Converter with Sync Using Custom Hook
import {useState, useEffect} from 'react';
function TemperatureConverter() {
    const [celcius, setCelsius] = useState('');
    const [fahrenheit, setFahrenheit] = useState('');
    const [active, setActive] = useState(null);
    useEffect(() => {
        if (celcius !== '') {
            setActive('celsius');

            setFahrenheit(Math.floor((celcius * 9/5 + 32) * 100) / 100);
        }
    }, [celcius]);
    useEffect(() => {
        if (fahrenheit !== '') {
            setActive('fahrenheit');
            setCelsius(Math.floor((fahrenheit - 32) * 5/9 * 100) / 100);
        }
    }, [fahrenheit]);
    return {celcius, setCelsius, fahrenheit, setFahrenheit, active};
}
export default TemperatureConverter;
