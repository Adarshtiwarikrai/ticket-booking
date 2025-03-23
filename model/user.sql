create table if not exists user(
    user_id serial primary key ,
    full_name varchar(50) not null,
    email varchar(100) not null unique,
    password varchar(100) not null
);
create table if not exists movie(
    movie_id serial primary key ,
    title varchar(100) not null,
    description text not null,
    release_date date not null,
    genre varchar(50) not null,
    rating decimal(2,1) not null,
    image_url varchar(255) not null
);

