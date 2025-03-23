import { useState } from "react";
import axios from "axios";

const HandleData = ({movie_id}) => {
    const [rows, setrows] = useState([]);
    const [name, setname] = useState("");
    const [section, setsection] = useState([]);
    const [price, setprice] = useState("");
    const [rowname, setrowname] = useState("");
    const [rowcount, setrowcount] = useState("");
    const [gap, setgap] = useState("");
    const handleupdate=(index,key,value)=>{
       let updaterow=rows[index][key]
       updaterow=value;
       rows[index][key]=updaterow;
       setrows([...rows])
    }
    const addrow=()=>{
        console.log("hiiii");
        setrows([...rows,[gap]],);
        setrowname(""); // Reset input values
        setrowcount("");
        setgap("");
    }
    const addsection=()=>{
        setsection([...section, { name, price, rows }]);
        setrows([]);
    }
    const handlesubmit=async ()=>{
        const data=JSON.stringify(section, null, 2)
        console.log(data);
        const a=JSON.parse(data)
        console.log(a);
        const b={"layout":a}
        await axios.post(`http://localhost:3001/movies/movies/upload/3`, b, {
            headers: { "Content-Type": "application/json" }
        });
    }
    return (
        <div className="max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-xl" >
           
            <div >
            <h1 className="text-2xl font-bold mb-4">Seat Layout Input</h1>
            <div className="mb-4">
                <input type="text" placeholder="Enter section name" value={name} onChange={(e) => setname(e.target.value)} className="border border-black rounded-md w-full h-10"/>
            </div>
            <div className="mb-4"> 
                <input type="text" placeholder="Enter price for section" value={price} onChange={(e) => setprice(e.target.value)} className="border border-black rounded-md w-full h-10"/>
            </div>
            {rows.map((row, index) => (
                <div key={index} className="flex justify-between align-between h-[40%]">
                    <input type="text" placeholder="Enter row name" value={rows[index][0]} onChange={(e) => handleupdate(index,0,e.target.value)} className="border border-black rounded-md w-[30%] h-10 mb-2"/>
                    <input type="text" placeholder="Enter row count" value={rows[index][1]} onChange={(e) => handleupdate(index,1,e.target.value)}  className="border border-black rounded-md w-[30%] h-10 mb-2"/>
                    <input type="text" placeholder="Enter gap" value={rows[index][2]} onChange={(e) => handleupdate(index,2,e.target.value)}  className="border border-black rounded-md w-[30%] h-10 mb-2"/>
                    
                </div>
            ))}
            
            <button className='bg-blue-500 text-white p-2 rounded-lg mt-4' onClick={() =>addrow()} >
                Add Row
            </button>
            <button  className='bg-green-500 text-white p-2 rounded-lg mt-4' onClick={()=>addsection()}  >
                Add Section
            </button>
            <button className='bg-red-500 text-white p-2 rounded-lg mt-4' onClick={()=>handlesubmit()
            }> 
                Submit
            </button>
         
            
        </div>
        <h3 className="text-xl font-semibold mt-4">Generated Layout:</h3>
        <pre className="bg-gray-100 p-4 rounded text-sm">{JSON.stringify(section, null, 2)}</pre>

        </div>
    );
};

export default HandleData;
//  <h3 className="text-xl font-semibold mt-4">Generated Layout:</h3>
//<pre className="bg-gray-100 p-4 rounded text-sm">{JSON.stringify(section, null, 2)}</pre>
