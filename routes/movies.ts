import express from 'express'
import multer from 'multer'
import  {getallmovie,getmovie,groupmovie,newmovie,toprated,newmovies,getmoviesreview,newreview,booking,uploaddata,signedurl} from '../controller/movie'
const upload=multer({storage:multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 },
})
const router = express.Router()
router.get('/movies', getallmovie);
router.get('/movies/:id', getmovie);
router.get('/movies/genre/:genre_type', groupmovie);
router.get('/movies/toprated', toprated);
router.get('/movies/review/:id', getmoviesreview);

// POST routes
router.post('/movies/newmovies', upload.single('image_url'), newmovies);
router.post('/movies/:id/review', newreview); // Updated for clarity
router.post('/movies/booking/:id', booking);
router.post('/movies/upload/:id', uploaddata);
router.post('/movies/signedurl', signedurl);

export default router
// [
//     {
//         "movie_id": 2,
//         "title": "inception",
//         "description": "A thief who enters people's dreams to steal secrets is given a mission to plant an idea in someone's mind..",
//         "release_date": "2010-07-15T18:30:00.000Z",
//         "location": "bhopal",
//         "genre": "action",
//         "rating": null,
//         "image_url": "https://posterspy.com/wp-content/uploads/2020/11/92756ED7-ABFF-4D1C-A627-05C517B343C8-1500x2250.jpeg"
//     },
//     {
//         "movie_id": 1,
//         "title": "chhava",
//         "description": "Chhava is a historical drama depicting the life and legacy of Chhatrapati Sambhaji Maharaj, the valiant son of Shivaji Maharaj.",
//         "release_date": "2025-02-17T18:30:00.000Z",
//         "location": "bhopal",
//         "genre": "action",
//         "rating": "8.7",
//         "image_url": "http://upload.wikimedia.org/wikipedia/en/7/75/Chhaava_film_poster.jpg"
//     }
// ]