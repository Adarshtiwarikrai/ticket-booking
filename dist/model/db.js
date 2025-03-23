"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.client = void 0;
const pg_1 = require("pg");
const client = new pg_1.Client('postgresql://neondb_owner:Bvk0KX3IxLlT@ep-young-violet-a5yinpzw-pooler.us-east-2.aws.neon.tech/neondb?sslmode=require');
exports.client = client;
client.connect();
client.query(`
    create table if not exists user_table(
    user_id serial primary key ,
    full_name varchar(50) not null,
    email varchar(100) not null unique,
    location varchar(100) not null,
    password varchar(100) not null
)`, (err, res) => {
    if (err)
        throw err;
    console.log(res.rows);
});
client.query(`
    create table if not exists movies(
      movie_id serial primary key ,
    title varchar(100) not null,
    description varchar(255) not null,
    release_date date not null,
    location varchar(100) not null,
    genre varchar(50) not null,
    rating decimal(3,1) check (rating between 0 and 10),
    image_url varchar(255) not null
    )`, (err, res) => {
    if (err)
        throw err;
    console.log(res.rows);
});
client.query(`
   create table if not exists event(
   event_id serial primary key ,
   event_name varchar(100) not null,
   event_date date not null,
   event_location varchar(100) not null,
   event_description varchar(255) not null,
   event_image_url varchar(255) not null,
   evnet_genre varchar(50) not null
   )`, (err, res) => {
    if (err)
        throw err;
    console.log(res.rows);
});
client.query(`
    create table if not exists review(
    review_id serial primary key ,
    user_id int not null,
    movie_id int ,
    event_id int,
    review varchar(255) not null,
    rating decimal(3,1) not null check (rating between 0 and 10),
    foreign key (user_id) references user_table(user_id),
    foreign key (movie_id) references movies(movie_id),
    foreign key (event_id) references event(event_id)
)`, (err, res) => {
    if (err)
        throw err;
    console.log(res.rows);
});
client.query(`
  create Table if not exists booking(
  booking_id serial primary key,
  movie_id int not null,
  place varchar(50) not null,
  seat JSONb not null ,
  time varchar(50) not null,
  foreign key (movie_id) references movies(movie_id) on delete cascade,
  unique(movie_id,place,time)
  )`, (err, res) => {
    if (err)
        throw err;
    console.log(res.rows);
});
client.query(`
  create table if not exists history(
  history_id serial primary key,
  user_id int,
  movie_id int ,
  event_id int ,
  price decimal(10,2),
  foreign key (user_id) references user_table(user_id),
  foreign key (movie_id) references movies(movie_id),
  foreign key (event_id) references event(event_id)
  )`, (err, res) => {
    if (err)
        throw err;
    console.log(res.rows);
});
client.query(`
  create table if not exists moviedata(
  create_id serial primary key,
  movie_id int not null ,
  location varchar(50) not null ,
  place varchar(50) not null,
  seat JSONB not null ,
  foreign key (movie_id) references movies(movie_id)
  )`, (err, res) => {
    if (err)
        throw err;
    console.log(res.rows);
});
