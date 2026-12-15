import { error } from 'console';
import http from 'http';
import { URL } from 'url';

let todos = [
    { id: 1, name: "SRIKANTH K", age: 21, task: "NodeJs", completed: true },
    { id: 2, name: "Camron G", age: 26, task: "Cricket", completed: false }
]

const server = http.createServer((req, res) => {
    const { method, url } = req;

    const parsedURL = new URL(url, `http://${req.headers.host}`);

    const pathname = parsedURL.pathname;

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,PUT,POST,PATCH,DELETE,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }
    // Get method for getting the todo's on "/todos"
    if (method === 'GET' && pathname === '/todos') {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify(todos));
    }
    else if (method === "POST" && pathname === "/todos") {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            try {
                const newTodo = JSON.parse(body);
                newTodo.id = todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1;
                todos.push(newTodo);
                res.writeHead(201, { 'content-type': 'application/json' });
                res.end(JSON.stringify(newTodo));
            } catch (error) {
                res.writeHead(400, { 'content-type': 'application/json' });
                res.end(JSON.stringify({ error: 'Invalid JSON' }))
            }
        });
    } else if (method === 'PUT' && pathname.startsWith('/todos/')) {
        const id = parseInt(pathname.split('/')[2]);
        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            try {
                const updatedTodo = JSON.parse(body);
                const index = todos.findIndex(t => t.id === id);

                if (index === -1) {
                    res.writeHead(404, { "content-type": "application/json" });
                    res.end(JSON.stringify({ error: "Given Todo is not Found!" }))
                } else {
                    todos[index] = { ...todos[index], ...updatedTodo };
                    res.writeHead(200, { "content-type": "application/json" });
                    res.end(JSON.stringify(todos[index]));
                }
            } catch (error) {
                res.writeHead(400, { "content-type": "application/json" });
                res.end(JSON.stringify({ error: "Invalid JSON" }));
            }
        });
    }
    else if (method === 'DELETE' && pathname.startsWith('/todos/')) {
        const id = parseInt(pathname.split('/')[2]);
        const index = todos.findIndex(t => t.id === id);

        if (index === -1) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Todo not found' }));
        } else {
            todos = todos.filter(t => t.id !== id);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'Todo deleted successfully' }));
        }
    }
    else{
        res.writeHead(404,{'content-type':'application/json'});
        res.end(JSON.stringify({error:"Not Found"}));
    }
});

const PORt = 3000;
server.listen(PORt, () => {
    console.log('server is listening at http://localhost:3000');
})