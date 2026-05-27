///create server using http module

const http = require('http');
//const app = require('./app'); //importing the server from app.js

//const importedServer = http.createServer(app); //using the imported server to create the http server

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.setHeader('Content-Type', 'text/html');
        res.write('<Form action="/details" method="post"><input type="text" name="name" placeholder="Enter your name"><button type="submit">Submit</button></Form>');
        return res.end();
    }
    if (req.url === '/details' && req.method === 'POST') {
        const chunks = [];
        res.setHeader('Location', '/details'); //redirect to home page after form submission
        req.on('data', (chunk) => {
            chunks.push(chunk); //collect the form data in chunks
            console.log(chunk.toString()); //log the form data to the console
        });
        req.on('end', () => {
            console.log(`Form data received successfully ${Buffer.concat(chunks).toString()}`); //log a message when form data is received successfully
        });
        res.statusCode = 302; 
        return res.end();
    }
    if(req.url === '/details' && req.method === 'GET') {
        res.setHeader('Content-Type', 'text/html');
        res.write('<h1>Form submitted successfully</h1>');
        return res.end();
    }
});

server.listen(3000);