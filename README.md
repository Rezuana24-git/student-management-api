# Student Management API

A REST API built with Node.js and Express.js. Data is stored in memory and resets on restart.

## Run
    npm install
    node server.js

## Endpoints
- GET /students
- GET /students/:id
- POST /students
- PUT /students/:id
- DELETE /students/:id

POST and PUT need: name, age, department