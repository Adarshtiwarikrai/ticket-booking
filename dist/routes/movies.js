"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const multer_1 = __importDefault(require("multer"));
const movie_1 = require("../controller/movie");
const upload = (0, multer_1.default)({ storage: multer_1.default.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 },
});
const router = express_1.default.Router();
router.get('/movies', movie_1.getallmovie);
router.get('/movies/:id', movie_1.getmovie);
router.get('/movies/genre/:genre_type', movie_1.groupmovie);
router.get('/movies/toprated', movie_1.toprated);
router.get('/movies/review/:id', movie_1.getmoviesreview);
// POST routes
router.post('/movies/newmovies', upload.single('image_url'), movie_1.newmovies);
router.post('/movies/:id/review', movie_1.newreview); // Updated for clarity
router.post('/movies/booking/:id', movie_1.booking);
router.post('/movies/upload/:id', movie_1.uploaddata);
router.post('/movies/signedurl', movie_1.signedurl);
exports.default = router;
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
