import { useState, useEffect } from "react"

function App() {
  const [status, setStatus] = useState("checking...")

  useEffect(() => {
    fetch("http://localhost:8000/health")
      .then(res => res.json())
      .then(data => setStatus(data.message))
      .catch(() => setStatus("Backend not reachable"))
  }, [])

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>AI Knowledge Assistant</h1>
      <p>Backend status: <strong>{status}</strong></p>
    </div>
  )
}

export default App