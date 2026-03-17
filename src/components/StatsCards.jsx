import {useEffect,useState} from "react"

export default function StatsCards(){

const [data,setData] = useState({})

useEffect(()=>{

fetch("http://localhost:5000/stats/users")
.then(r=>r.json())
.then(d=>setData(d))

},[])

return(

<div className="grid grid-cols-4 gap-6">

<Card title="Visitors" value={data.totalUsers}/>
<Card title="New Visitors" value={data.frequentUsers}/>
<Card title="Total Engagement" value="1m 50s"/>
<Card title="User Growth" value="250"/>

</div>

)

}

function Card({title,value}){

return(

<div className="bg-white p-6 rounded shadow">

<h3 className="text-gray-500">{title}</h3>

<p className="text-3xl font-bold">{value}</p>

</div>

)

}