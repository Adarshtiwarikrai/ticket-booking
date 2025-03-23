import { useEffect,useState } from "react";
import Hearder from "./compnents/header";
import Image from "./compnents/Image";
const Home=()=>{
    return (
        <div className="flex">
            
        <div className="flex flex-col align-center min-h-screen w-screen overflow-auto">
        <Hearder/>
        <div className=" w-[80%]  mx-[10%] my-[10%] border border-black">
        <Image/>
        </div>
        </div>
        </div>
    )
}
export default Home;