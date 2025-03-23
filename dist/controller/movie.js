"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.signedurl = exports.uploaddata = exports.booking = exports.newreview = exports.getmoviesreview = exports.newmovies = exports.toprated = exports.newmovie = exports.groupmovie = exports.getmovie = exports.getallmovie = void 0;
const db_1 = require("../model/db");
const multer_1 = __importDefault(require("multer"));
const dotenv_1 = __importDefault(require("dotenv"));
const storage_1 = require("@google-cloud/storage");
dotenv_1.default.config();
const storage = new storage_1.Storage({ keyFilename: 'key.json' });
const bucket = storage.bucket('moviebucket4');
function setBucketCors() {
    return __awaiter(this, void 0, void 0, function* () {
        yield bucket.setMetadata({
            cors: [
                {
                    origin: ["http://localhost:3001"], // ✅ Corrected localhost URL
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
    });
}
// ✅ Call this function once to update CORS
setBucketCors().catch(console.error);
const upload = (0, multer_1.default)({ storage: multer_1.default.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 },
});
//layout{
// excutive{
// row{[a,15,25,
//       a,16,34
//]}}}
const handlelayout = (totalseat, layout) => __awaiter(void 0, void 0, void 0, function* () {
    let row = {};
    let setup = {};
    for (const i of layout) {
        row = {};
        for (const j of i.rows) {
            let name = j[0];
            let seat = '';
            let a = Number(j[1]);
            const arr = j[2].split(',').map(Number);
            console.log(arr);
            for (let k = 0; k < a; k++) {
                if (arr.includes(k)) {
                    seat += '_';
                }
                else {
                    seat += '.';
                }
            }
            row[name] = seat;
        }
        setup[i.name] = { price: i.price, row: row };
    }
    return setup;
});
const signedurl = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("hiiii");
    try {
        const { name, content } = req.body;
        const blob = storage.bucket(bucket.name).file(name);
        console.log("hiiii");
        const url = yield blob.getSignedUrl({
            action: 'write',
            expires: Date.now() + 15 * 60 * 1000,
            contentType: content,
        });
        res.status(200).json({ uploadUrl: url });
    }
    catch (error) {
        console.error("Error generating signed URL:", error);
        res.status(500).json({ message: "Failed to generate upload URL" });
    }
});
exports.signedurl = signedurl;
const getallmovie = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { location } = req.body;
        const movies = yield db_1.client.query(`SELECT * FROM movies where location=$1`, [location]);
        res.status(200).json(movies.rows);
        return;
    }
    catch (err) {
        res.status(500).json({ message: err.message });
        return;
    }
});
exports.getallmovie = getallmovie;
const getmovie = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const movies = yield db_1.client.query(`SELECT * FROM movies where movie_id=$1`, [id]);
        if (movies.rows.length === 0) {
            res.status(404).json({ message: 'movie not found' });
            return;
        }
        res.status(200).json({ movie: movies.rows });
    }
    catch (err) {
        res.status(500).json({ message: err.message });
        return;
    }
});
exports.getmovie = getmovie;
const groupmovie = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { genre_type } = req.params;
        const movies = yield db_1.client.query(`SELECT * 
        FROM movies
        where genre=$1 `, [genre_type]);
        res.status(200).json({ movie: movies.rows });
        return;
    }
    catch (err) {
        res.status(500).json({ message: err.message });
        return;
    }
});
exports.groupmovie = groupmovie;
const newmovie = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { location } = req.body;
        const movies = yield db_1.client.query(`select * from movies
        where location=$1
        order by release_date desc 
        limit 10`, [location]);
        res.status(200).json({ movie: movies.rows });
        return;
    }
    catch (err) {
        res.status(500).json({ message: err.message });
        return;
    }
});
exports.newmovie = newmovie;
const toprated = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { location } = req.body;
        const movies = yield db_1.client.query(`select * from movies
        order by rating desc 
        where location=$1
        limit 10`, [location]);
        res.status(200).json({ movie: movies.rows });
        return;
    }
    catch (err) {
        res.status(404).json({ message: err.message });
        return;
    }
});
exports.toprated = toprated;
const newmovies = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { title, description, release_date, location, genre, image_url } = req.body;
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
        const movie = yield db_1.client.query(`insert into movies(title,description,release_date,location,genre,image_url)
    values($1,$2,$3,$4,$5,$6)
    returning *`, [title, description, release_date, location, genre, image_url]);
        res.status(201).json({ movie: movie.rows[0] });
    }
    catch (err) {
        res.status(404).json({ message: err.message });
        return;
    }
});
exports.newmovies = newmovies;
const uploaddata = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const { location, place, seat, totalseat, layout } = req.body;
        const seat2 = yield handlelayout(totalseat, layout);
        console.log(seat2);
        if (!seat) {
            res.status(404).json({ message: 'seat not uploaded due to some error' });
            return;
        }
        const movie = yield db_1.client.query(`insert into moviedata(movie_id,location,place,seat)
    values($1,$2,$3,$4)
    returning *`, [id, location, place, seat]);
        res.status(201).json({ movie: movie.rows[0] });
    }
    catch (err) {
        res.status(404).json({ message: err.message });
        return;
    }
});
exports.uploaddata = uploaddata;
const getmoviesreview = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const movies = yield db_1.client.query(`select * ,review.review,review.rating from review left join movies on movies.movie_id=review.movie_id
        where movies.movie_id=$1`, [id]);
        if (movies.rows.length == 0) {
            res.status(404).json({ message: 'movie not found' });
            return;
        }
        res.status(200).json({ movie: movies.rows });
    }
    catch (err) {
        res.status(404).json({ message: err.message });
        return;
    }
});
exports.getmoviesreview = getmoviesreview;
const newreview = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const { review, rating, user_id } = req.body;
        const user = yield db_1.client.query(`select * from user_table where user_id=$1`, [user_id]);
        if (user.rows.length == 0) {
            res.status(404).json({ message: 'user not found' });
            return;
        }
        const newreview = yield db_1.client.query(`insert into review (review,rating,movie_id,user_id)
             values ($1,$2,$3,$4)`, [review, rating, id, user_id]);
        const averagerating = yield db_1.client.query(`select avg(rating) as avg from review where movie_id=$1`, [id]);
        const average = yield db_1.client.query(`update movies set rating=$1 where movie_id=$2`, [averagerating.rows[0].avg, id]);
        res.status(200).json({ message: 'new review added' });
        return;
    }
    catch (err) {
        res.status(404).json({ message: err.message });
        return;
    }
});
exports.newreview = newreview;
const booking = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const { location, place } = req.body;
        const movie = yield db_1.client.query(`select *  from moviedata   where movie_id=$1 and location =$2 and place=$3`, [id, location, place]);
        res.status(200).json({ movie: movie.rows[0] });
    }
    catch (err) {
    }
});
exports.booking = booking;
//asdfasdfasdfasdfklsdfd
//gcloud projects add-iam-policy-binding top-script-448817-a1   --member="serviceAccount:my-service-account@top-script-448817-a1.iam.gserviceaccount.com"  --role="roles/storage.admin"
