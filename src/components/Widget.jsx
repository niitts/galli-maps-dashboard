export default function Widget({title,value,subtitle}){

return(

<div className="widget">

<h4>{title}</h4>

<h2>{value}</h2>

<p>{subtitle}</p>

</div>

)

}