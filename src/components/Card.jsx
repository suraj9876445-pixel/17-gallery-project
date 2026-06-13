function Card(props){
  return <div>
   <a href={props.elem.url}target='blank'>  <div className='h-40 w-44 overflow-hidden '>


   <img className='h-full rounded-xl object-cover' src={props.elem.download_url} alt="" />

    </div>
    <h1 className='font-bold text-lg'>{props.elem.author}</h1>
    
    </a>
    </div>
}
export default Card;




 