import http from 'http';
import {URL} from 'url';

let todos=[
    {id:1,name:"SRIKANTH K",age:21,task:"NodeJs",completed:true},
    {id:2,name:"Camron G",age:26,task:"Cricket",completed:false}
]

const server=http.createServer((req,res)=>{
    const {method,url}=req;

    const parsedURL=new URL(url,`http://${req.headers.host}`);

    const pathname=parsedURL.pathname;

    res.setHeader('Access-Control-Allow-Origin','*');
    res.setHeader('Access-Control-Allow-Methods','GET,PUT,POST,PATCH,DELETE,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers','Content-Type');

    if(method==='OPTIONS'){
        res.writeHead(204);
        res.end();
        return;
    }

    if(method==='GET'&& pathname==='/todos'){
        res.writeHead(200,{"content-type":"application/json"});
        res.end(JSON.stringify(todos));
    }
})

const PORt=3000;
server.listen(PORt,()=>{
    console.log('server is listening at http://localhost:3000');
})