
const http = require("http");
const port = 4000;
const server = http.createServer((req, res)=>{
    res.setHeader("content-type", "application/Json")
    if (req.method === "GET"){
        res.write(JSON.stringify({message: "you made ba Get request"}))
    }else if (req.method === "POST"){
        res.write(JSON.stringify({message: "you made a POST request"}))
    }else if (req.method === "PUT"){
        res.write(JSON.stringify({message: "you made a PUT request"}))
    }else if (req.method === "DELETE"){
        res.write(JSON.stringify({message: "you made a DELETE request"}))
    }else{
        res.statusCode = 404
       res.write(JSON.stringify({error: "method Not allowed"})) 
   }  
})

server.listen(port, ()=>{
    console.log("server is running on port 4000")
})

