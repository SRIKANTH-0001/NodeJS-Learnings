import https from 'https';
import fs from 'fs';

const options = {
  key: fs.readFileSync(new URL('./key.pem', import.meta.url)),
  cert: fs.readFileSync(new URL('./cert.pem', import.meta.url)),
};

const server = https.createServer(options, (req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello from Node HTTPS!');
});

server.listen(3000, () => {
  console.log('Server running at https://localhost:3000');
});

//Command to get those cert.pem and key.pem file from git bash

    // openssl req -x509 -newkey rsa:2048 -keyout key.pem -out cert.pem -days 365 -nodes -subj "/CN=localhost"

//Command to move generated files to our directory

    // cd /c/Users/A112655517/Desktop/NodeJS-Learnings mv ~/key.pem ~/cert.pem .