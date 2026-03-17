import { useEffect, useState } from "react"

export default function TopDistricts() {

  const [districts, setDistricts] = useState([])

  useEffect(() => {

    fetch("http://localhost:5000/api/districts")
      .then(res => res.json())
      .then(data => setDistricts(data))

  }, [])

  return (

    <div className="chart-card">

      <h3>Top Districts</h3>

      {districts.map((d, i) => (

        <div key={i} className="district">

          <span>{d.city}</span>

          <div className="bar">

            <div
              className="bar-fill"
              style={{ width: `${d.users / 10}%` }}
            />

          </div>

        </div>

      ))}

    </div>

  )
}