import { useEffect,useState } from "react";
const Image=()=>{
    const [cusdata,setcusdata]=useState([])
 const data=[
        {
         id:'1',
         url:'http://upload.wikimedia.org/wikipedia/en/7/75/Chhaava_film_poster.jpg',
         title:'Chhaava',
         rating:9.4,
        },
        {
         id:'2',
         url:'https://mir-s3-cdn-cf.behance.net/project_modules/hd/8d8f28105415493.619ded067937d.jpg',
         title:'INTERSTELLAR',
         rating:9.2,
        },
        {
         id:'3',
         url:'https://posterspy.com/wp-content/uploads/2020/11/92756ED7-ABFF-4D1C-A627-05C517B343C8-1500x2250.jpeg',
         title:'INCEPTION',
         rating:9.2
        },
        { 
         id:'4',
         url:'https://www.itl.cat/pngfile/big/80-806947_3-idiots-movie-poster-idiots-3.jpg',
         title:'3 idiots',
         rating:9.0
        },
        {
         id:'5',
         url:'https://www.boxofficemovies.in/now/wp-content/uploads/Dangal-Movie-Poster-released-on-4July2016.jpg',
         title:'Dangal',
         rating:9.5
        },
        {
         id:'6',
         url:'http://bollywoodfarm.com/wp-content/uploads/2015/09/tamasha_first_look.jpg',
         title:'Tamasha',
         rating:8.5
        },
    ]
    useEffect(async()=>{
      const data=axios.get('https://api.themoviedb.org/3/movie/popular?api_key=3fd2be6f0c70a2efce4883d6b783a843')
    },[])
    return (
        <div className="grid grid-cols-5 gap-2">
         {data.map((item,index)=>(
            <div key={index} className="flex flex-col justify-center items-center">
                <img src={item.url} alt={item.title} className="w-full h-[80%]"/>
                <p>{item.title}</p>
                <p>{item.rating}</p>
            </div>
         ))}
        </div>
    )
}
export default Image;