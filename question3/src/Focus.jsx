import React, { useState, useRef, useEffect } from "react";

const FocusTracker = () => {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  // refs
  const inputRef = useRef(null);
  const focusCountRef = useRef(0);
  const prevMessageRef = useRef("");

  // track focus count
  const handleFocus = () => {
    focusCountRef.current += 1;
  };

  // handle typing
  const handleChange = (e) => {
    setText(e.target.value);
  };

  // add message
  const addMessage = () => {
    if (text.trim() === "") return;

    setMessages((prev) => [...prev, text]);

    // store previous message in ref (no re-render)
    prevMessageRef.current = text;

    setText("");
  };

  // programmatic focus
  const focusInput = () => {
    inputRef.current.focus();
  };

  // side effect
  useEffect(() => {
    if (messages.length > 0) {
      console.log("New message added:", messages[messages.length - 1]);
    }
  }, [messages]);

  return (
    <div style={{ padding: 20 }}>
      <h2>Focus Tracker</h2>

      <input
        ref={inputRef}
        value={text}
        onChange={handleChange}
        onFocus={handleFocus}
        placeholder="Type message..."
      />

      <br /><br />

      <button onClick={addMessage}>Add Message</button>
      <button onClick={focusInput}>Focus Input</button>

      <p>Focus count: {focusCountRef.current}</p>
      <p>Previous message: {prevMessageRef.current}</p>

      <h3>Message History</h3>
      <ul>
        {messages.map((msg, i) => (
          <li key={i}>{msg}</li>
        ))}
      </ul>
    </div>
  );
};

export default FocusTracker;