var http = require("http"); 
const port = 8000; 
//my first comment//
http.createServer(function(req, res) { 
 res.writeHead(200, { "Content-Type": "text/html" });
 res.end(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>My Page</title>
    </head>
    <body>
      <h1>Welcome to My Page</h1>
      <h2>About Me</h2>
      <h3>Who am I?</h3>
      <p>Hello! My name is Zahir Miah.</p>
      <p>I am a third year student and I am studying Computer Science. i have a passion for software engineering thats just yearning to be utilised, along side my love for computer science i have a deep rooted love for cars which stemmed from my family.</p>
    </body>
    </html>
    `);
     }).listen(port, function() { 
        console.log(`Node server is running on port ${port}...`); 
}); 