import {client} from '../model/db'
import multer from 'multer'
import { WebSocket } from 'ws'
import dotenv from 'dotenv'
import { Storage } from '@google-cloud/storage'
import {redis,work} from  '../model/redis'
dotenv.config()
const storage = new Storage({keyFilename: 'key.json'})
const bucket = storage.bucket('moviebucket4')
async function setBucketCors() {
    await bucket.setMetadata({
      cors: [
        {
          origin: ["http://localhost:3001"],  // ✅ Corrected localhost URL
          method: ["PUT", "POST", "GET", "DELETE"],
          responseHeader: [
            "Content-Type",
            "Authorization",
            "x-goog-resumable",
            "x-goog-meta-foo",
            "x-goog-meta-bar"
          ],
          maxAgeSeconds: 3600
        }
      ]
    });
    console.log("CORS configuration updated.");
  }
  
  // ✅ Call this function once to update CORS
  setBucketCors().catch(console.error);
  
const upload=multer({storage:multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 },
})
//layout{
// excutive{
// row{[a,15,25,
//       a,16,34
//]}}}
const handlelayout=async(totalseat:any,layout:any)=>{

   let row:{ [key: string]: string }={};
   let setup:{[key:string]:{price:Number,row:typeof row }}={};
    for(const  i of layout){
        row={};
        for(const j of i.rows){
         let name= j[0]
         let seat=''
         let a=Number(j[1])
         const arr=j[2].split(',').map(Number)
         console.log(arr)
         for(let k=0;k<a;k++){
            
            if(arr.includes(k)){
                seat+='_'
            }
            else{
           seat+='.'
           }
        }
        row[name]=seat;
        }
        setup[i.name]={price:i.price,row:row};
    }
    return setup;
}
const signedurl=async (req:any,res:any,next:any)=>{
    console.log("hiiii")
    try{
    const {name,content}=req.body;
    const blob=storage.bucket(bucket.name).file(name)
    console.log("hiiii")
    const url=await blob.getSignedUrl({
        action:'write',
        expires: Date.now() + 15 * 60 * 1000,
        contentType:content,
    })
    res.status(200).json({ uploadUrl: url });
  } catch (error) {
    console.error("Error generating signed URL:", error);
    res.status(500).json({ message: "Failed to generate upload URL" });
  }
}
const getallmovie=async(req:any,res:any,next:any)=>{
    try{
        const {location}=req.body
        const movies=await client.query(`SELECT * FROM movies where location=$1`,[location])
        res.status(200).json(movies.rows);
        return ;
    }
    catch(err:any){
        res.status(500).json({message:err.message})
        return ;
    
    }
}
const getmovie=async(req:any,res:any,next:any)=>{
    try{
     const {id}=req.params;
     const movies=await client.query(`SELECT * FROM movies where movie_id=$1`,[id])
     if(movies.rows.length===0){
        res.status(404).json({message:'movie not found'})
        return ;
     }
     res.status(200).json({movie:movies.rows});
    }
    catch(err:any){
        res.status(500).json({message:err.message})
        return ;
    }
}
const groupmovie=async(req:any,res:any,next:any)=>{
    try{
      const {genre_type}=req.params;
      const movies=await client.query(`SELECT * 
        FROM movies
        where genre=$1 `,[genre_type])
      res.status(200).json({movie:movies.rows});
      return ;
    }
    catch(err:any){
        res.status(500).json({message:err.message})
        return ;
    }
}
const newmovie=async(req:any,res:any,next:any)=>{
    try{
        const {location}=req.body
     const movies=await client.query(`select * from movies
        where location=$1
        order by release_date desc 
        limit 10`,[location])
        res.status(200).json({movie:movies.rows});
        return ;
    }
    catch(err:any){
        res.status(500).json({message:err.message})
        return ;
    }
}
const toprated = async(req:any,res:any,next:any)=>{
    try{
        const {location}=req.body
        const movies=await client.query(`select * from movies
        order by rating desc 
        where location=$1
        limit 10`,[location])
        res.status(200).json({movie:movies.rows});
        return ;
    }
    catch(err:any){
        res.status(404).json({message:err.message})
        return ;
    }
    
}
const newmovies = async(req:any,res:any,next:any)=>{
    try{

    const {title,description,release_date,location,genre,image_url}=req.body;
    // const image_url=req.file;
    // console.log(image_url,title)
    // const blob=storage.bucket(bucket.name).file(image_url.originalname).createWriteStream({
    //     metadata: { contentType: req.file.mimetype },
    //   });
    //   await new Promise((resolve, reject) => {
    //     blob.on('finish', resolve);
    //     blob.on('error', reject);
    //     blob.end(req.file.buffer);
    // });

    // Get public URL after upload finishes
    //const publicurl = `https://storage.googleapis.com/${bucket.name}/${image_url.originalname}`;

    // console.log(publicurl)
    // if(!publicurl){
    //     res.status(404).json({message:'file not uploaded due to someerror'})
    //     return ;
    // }
    const movie=await client.query(`insert into movies(title,description,release_date,location,genre,image_url)
    values($1,$2,$3,$4,$5,$6)
    returning *`,[title,description,release_date,location,genre,image_url])

   
    res.status(201).json({movie:movie.rows[0]})
    }
    catch(err:any){
        res.status(404).json({message:err.message})
        return ;
    }
}
const uploaddata=async(req:any,res:any,next:any)=>{
    try{
        const {id}=req.params
        const {location,place,seat,totalseat,layout}=req.body;
        const seat2=await handlelayout(totalseat,layout);
        console.log(seat2)
        if(!seat){
            res.status(404).json({message:'seat not uploaded due to some error'})
            return ;
        }
      const movie=await client.query(`insert into moviedata(movie_id,location,place,seat)
    values($1,$2,$3,$4)
    returning *`,[id,location,place,seat]);
    res.status(201).json({movie:movie.rows[0]})
    }
    catch(err:any){
        res.status(404).json({message:err.message})
        return ;
    }
}
const getmoviesreview = async(req:any,res:any,next:any)=>{
    try{
        const {id}=req.params
        const movies=await client.query(`select * ,review.review,review.rating from review left join movies on movies.movie_id=review.movie_id
        where movies.movie_id=$1`,[id])
        if(movies.rows.length==0){
            res.status(404).json({message:'movie not found'})
            return ;
        }
        res.status(200).json({movie:movies.rows});
    }
    catch(err:any){
        res.status(404).json({message:err.message})
        return ;
    }
}
const newreview=async(req:any,res:any,next:any)=>{
    try{
        const {id}=req.params
        const {review,rating,user_id}=req.body;
        const user=await client.query(`select * from user_table where user_id=$1`,[user_id])
        if(user.rows.length==0){
            res.status(404).json({message:'user not found'})
            return ;
        }
        const newreview=await client.query(`insert into review (review,rating,movie_id,user_id)
             values ($1,$2,$3,$4)`,[review,rating,id,user_id])
       
        const averagerating=await client.query(`select avg(rating) as avg from review where movie_id=$1`,[id])   
        const average=await client.query(`update movies set rating=$1 where movie_id=$2`,[averagerating.rows[0].avg,id])
        res.status(200).json({message:'new review added'})
        return ;
    }
    catch(err:any){
        res.status(404).json({message:err.message})
        return ;
    }
}

const booking=async(req:any,res:any,next:any)=>{
    try{
      const {id}=req.params;
      const {location,place} =req.body;
      const movie=await client.query(`select *  from moviedata   where movie_id=$1 and location =$2 and place=$3`,[id,location,place])
      
      res.status(200).json({movie:movie.rows[0]})
    }
    catch(err:any){
        
    }
}
export {getallmovie,getmovie,groupmovie,newmovie,toprated,newmovies,getmoviesreview,newreview,booking,uploaddata,signedurl}

//asdfasdfasdfasdfklsdfd
//gcloud projects add-iam-policy-binding top-script-448817-a1   --member="serviceAccount:my-service-account@top-script-448817-a1.iam.gserviceaccount.com"  --role="roles/storage.admin"
