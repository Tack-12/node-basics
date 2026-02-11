const http = require('node:http');
const fs = require('node:fs');

const contact_me = fs.readFileSync("./contact-me.html");
const about = fs.readFileSync("./about.html");
const error_page = fs.readFileSync("./404.html");
const index = fs.readFileSync("./index.html");


const server = http.createServer((req, res) => {
    res.setHeader( 'Content-Type', 'text/html' );
    
    switch (req.url){
        case "/contact-me":
            res.writeHead(200);
            res.end(contact_me);
            break;
        case "/about":
            res.writeHead(200);
            res.end(about);
            break;
        case "/":
            res.writeHead(200);
            res.end(index);
            break;
        default:
            res.writeHead(404);
            res.end(error_page);
            break;
    }
})


server.listen(8080);