import { useState, useEffect } from 'react';

function Flow() {
  const [startDate, setStartDate] = useState("");
  const [cycleLength, setCycleLength] = useState(28); // Fixed typo
  const [nextPeriod, setNextPeriod] = useState("");
  const [symptoms, setSymptoms] = useState([]); // Fixed typo
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [mood, setMood] = useState("");
  const [savedData, setSavedData] = useState({});
  const [logs, setLogs] = useState([]);


  // Prediction logic
  useEffect(() => {
    if (startDate) {
      const date = new Date(startDate);
      // Adding days to the date
      date.setDate(date.getDate() + Number(cycleLength));
      setNextPeriod(date.toDateString());
    }
  }, [startDate, cycleLength]);

  useEffect(() => {
    localStorage.setItem("name",name);
    localStorage.setItem("age",age);
  }, []);

  useEffect(() => {
    const savedName = localStorage.getItem("name");
    const savedAge = localStorage.getItem("age");

    if (savedName) setName(savedName);
    if (savedAge) setAge(savedAge);
  }, []);

  const saveLog = () => {
    if (! startDate) return;

    const newLog = {
      date: startDate,
      mood,
      symptoms
    };
    setLogs([...logs, newLog]);
  };



  return (
    <div className='container'>
      <h1>🌸 Period Tracker</h1>
      <div className='dashboard'>
        <h2>Dashboard</h2>

        <p><strong>Name:</strong> {name || "Not set"}</p>
        <p>
          <strong>Next Period:</strong> {""}
          {nextPeriod ? nextPeriod : "Not calculated yet"}
        </p>
        <p>
          <strong>Mood:</strong>{""}
          {mood ? mood : "No mood selected"}
        </p>
        {(() => {
          const fertile = getFertileWindow();
          if (fertile) return null;
          return (
            <p>
              <strong>Fertile Window:</strong>{""}
              {fertile.start} - {fertile.end}
            </p>

          );   


        })}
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
      <button onClick={()=> alert("profile saved!")}>
        Save Info
      </button>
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
       <button onClick={saveLog}>Save Daily Log</button>

       <h3>History</h3>
       <ul>
        {logs.map((log, index) => (
          <li key={index}>
            {log.date} - {log.mood} 
            </li>
        ))}
       </ul>

    </div>
    </div>
  )
 
}

export default Flow;