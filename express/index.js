const express = require('express'); //returns a fundtion
const app = express();

//apis
// '/' = root route; path can be anything;
// request and response both are objects;
// we generally use req and res as variables for them but can also use any other name;

app.get('/', (req,res)=>{res.send("welcome to root route")});
app.get('/mak', (req,res) => {res.send("this is the mak get request")});
app.post('/mak', (req, res) => {res.send("this is the mak post request")});

const PORT = 5050;
app.listen(PORT, ()=>{
    console.log(`SERVER IS CONNECTED AT PORT ${PORT}`);
})

//to start the server use npm start or node index.js command in terminal;

// to check the server use: http://localhost:5050/ '/' is by default means writting and not writting it is same;

//by default path = '/';
//by default method = GET(BROWSER); so browser only run get method to run post method
// to run post method we can use form method but we dont have frontend;
// so we use somebody to to perform post request;
//so we use postman(xternally install)/ thuderclient(vs code);
// postman and thuderclient both are api testing tools and help us to hit different types of requests;

//imp note-- whenever we change any content then we have to fisrt teminate the current running app by ctrl c.
// after this we have to restart it by npm start or node index.js command;


// using post we send data to the server;but where to send and how to send is main thing;
// so we send the data in the body in req.body;