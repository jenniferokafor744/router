import { useState, useEffect } from 'react';

function Flow() {
  const [startDate, setStartDate] = useState("");
  const [cycleLength, setCycleLength] = useState(28); // Fixed typo
  const [nextPeriod, setNextPeriod] = useState("");
  const [symptoms, setSymptoms] = useState([]); // Fixed typo
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [mood, setMood] = useState("");

  // Prediction logic
  useEffect(() => {
    if (startDate) {
      const date = new Date(startDate);
      // Adding days to the date
      date.setDate(date.getDate() + Number(cycleLength));
      setNextPeriod(date.toDateString());
    }
  }, [startDate, cycleLength]);

  return (
    <div className='container'>
      <h1>🌸 Period Tracker</h1>
      <h3>User Info</h3>

      <label>Name:</label>
      <input 
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br/><br />

      <label>Age:</label>
      <input 
        type="number"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <br/><br />
      <label>Last Period Start:</label>
      <input 
        type="date"
        value={startDate}
        onChange={(e) => setStartDate(e.target.value)}
      />
      
      {nextPeriod && (
        <h3>Next Period: {nextPeriod}</h3>
      )}

      <hr />
      <h3>Select Mood</h3>

      <button
        style={{
          backgroundColor: mood === "Happy" ? "#ff4d88" : "#eee",
          color: mood === "Happy" ? "white" : "black"
        }}
        onClick={() => setMood("Happy")}
      >😀 Happy
      </button>

      <button
        style={{
          backgroundColor: mood === "Sad" ? "#ff4d88" : "#eee",
          color: mood === "Sad" ? "white" : "black"
        }}
        onClick={() => setMood("Sad")}
      >😢 Sad
      </button>

      <button
        style={{
          backgroundColor: mood === "Angry" ? "#ff4d88" : "#eee",
          color: mood === "Angry" ? "white" : "black"
        }}
        onClick={() => setMood("Angry")}
      >😡 Angry
      </button>

      <p>Selected Mood: {mood}</p>
    </div>
  );
}

export default Flow;