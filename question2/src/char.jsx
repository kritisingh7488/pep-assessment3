
import {useState, useEffect} from 'react';
function useCharacterCount(limit) {
    const [message, setMessage] = useState('');
    const [remaining, setRemaining] = useState(limit);
    const [warning, setWarning] = useState(false);
    useEffect(() => {
        setRemaining(limit - message.length);
        setWarning(remaining <= 10);
    }, [message, remaining, limit]);
    const handleChange = (e) => {
        if (e.target.value.length <= limit) {
            setMessage(e.target.value);
        }
    };
    return {message, remaining, warning, handleChange};
}
export default useCharacterCount;
