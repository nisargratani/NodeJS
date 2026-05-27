///create server using http module

const http = require('http');

const server = http.createServer((req,res)=>{
    console.log("Hello World from Server");
    res.setHeader('Content-Type','text/html');
    res.write('<h1>Hello World from Server</h1>');
    res.end();

    process.exit();     //to stop the server after one request, otherwise it will keep running and you will have to stop it manually
});

server.listen(3000);

exports = server;