import { useEffect,useState } from "react";
import HandleData from "./data";
import axios from "axios";
const Movie=()=>{
    const [movie,setmovie]=useState();
    const [name,setname]=useState();
    const [desc,setdesc]=useState();
    const [rating,setrating]=useState();
    const [year,setyear]=useState();
    const [genre,setgenre]=useState();
    const [location,setlocation]=useState('bhopal');
    //title,description,release_date,location,genre
    const handleimageupload=async (e)=>{
        const file=e.target.files[0];
        setmovie(file);
    }
    const handlesumbit=async ()=>{
       const res=await axios.post("http://localhost:3001/movies/movies/signedurl",({name:movie.name,content:movie.type}));
      
       console.log(res);
       const url=res.data.uploadUrl
       const res2=await axios.put(url,movie,{ headers: {
        "Content-Type": res.headers["content-type"],  // ✅ Ensure correct content type,
         "x-goog-resumable": "start",
        "x-goog-content-length-range": "0,104857600"  // ✅ Allow files up to 100MB
    }});
       console.log(res2);
       const res3=await axios.post("http://localhost:3001/movies/movies/newmovies",({name,desc,rating,year,genre,location}));
       console.log(res3);
       
    }
  return (
    <div className="w-full h-full mt-5 max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-xl">
      <h1 className="text-2xl font-bold mb-4 text-center">Movie Details</h1>
      <div className="mb-5">
      <label htmlFor="date-input" className="block text-lg font-semibold text-gray-700 mb-2">Movie Name: </label>
 
      <input type="text" placeholder="Enter Movie name" value={name} onChange={(e) => setname(e.target.value)} className="border border-black rounded-md w-[90%] h-10 "/>
      </div>
      <div className="mb-5">
      <label htmlFor="date-input" className="block text-lg font-semibold text-gray-700 mb-2">Description: </label>
    
      <input type="text" placeholder="Enter Movie name" value={desc} onChange={(e) => setdesc(e.target.value)} className="border border-black rounded-md w-[90%] h-20 "/>
      </div>
      <div className="mb-5">
      <label htmlFor="date-input" className="block text-lg font-semibold text-gray-700 mb-2">Genre: </label>
   
      <input type="text" placeholder="Enter Movie name" value={genre} onChange={(e) => setgenre(e.target.value)} className="border border-black rounded-md w-[90%] h-10 "/>
      </div>
      <div className="mb-5">
      <label htmlFor="date-input"  className="block text-lg font-semibold text-gray-700 mb-2">MOVIE POSTER: </label>

      <input type="file" accept="image/*" className="bg-white rounded-md file:bg-blue-500 file:rounded-md file:px-4 file:py-3" onChange={(e)=>handleimageupload(e)}/>
      </div>
      <div className="mb-5">
      <label htmlFor="date-input" className="block text-lg font-semibold text-gray-700 mb-2">Select Date: </label>
 
      <input type="date" placeholder="Enter genre" value={year} onChange={(e) => setyear(e.target.value)} className="border border-black rounded-md w-[90%] h-10 "/>
      </div>
      <div className="text-center">
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition" onClick={()=>handlesumbit()}>
          Submit Movie
        </button>
      </div>
    </div>
  )
}
export default Movie;