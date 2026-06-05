import fs from 'fs';
import http from 'http';
import path from 'path';

const show = (res, content, type, status = 200) => {
    res.writeHead(status, { 'Content-Type': type });
    res.write(content);
    res.end();
};

const server = http.createServer(async (req, res) => {
    try {
    
        if (req.method === "GET" && req.url === "/") {
            const data = await fs.promises.readFile('./public/index.html');
            show(res, data, 'text/html');
        } 
        else if (req.method === "GET" && req.url === "/style.css") {
            const data = await fs.promises.readFile('./public/style.css');
            show(res, data, 'text/css');
        } 
        else if (req.method === "GET" && req.url === "/tracker.js") {
            const data = await fs.promises.readFile('./public/tracker.js');
            show(res, data, 'application/javascript');
        } 
        else if (req.method === "GET" && req.url === "/admin") {
            const data = await fs.promises.readFile('./public/admin.html');
            show(res, data, 'text/html');
        } 
        else if (req.method === "GET" && req.url === "/admin.js") {
            const data = await fs.promises.readFile('./public/admin.js');
            show(res, data, 'application/javascript');
        } 
        
        else if (req.method === "GET" && req.url === "/api/analytics") {
            const dirPath = path.join(process.cwd(), 'analytics-data');
            let allClicks = [];
            
            try {
                const files = await fs.promises.readdir(dirPath);
                for (const file of files) {
                    if (file.endsWith('.json')) {
                        const filePath = path.join(dirPath, file);
                        const content = await fs.promises.readFile(filePath, 'utf-8');
                        const jsonData = JSON.parse(content);
                        
                        if (jsonData.clicks && Array.isArray(jsonData.clicks)) {
                            allClicks = allClicks.concat(jsonData.clicks);
                        }
                    }
                }
            } catch (error) {
                console.error("No analytics folder found yet or error reading files. Sending empty data.");
            }
            
            show(res, JSON.stringify({ clicks: allClicks }), 'application/json', 200);
        }
        
        else if (req.method === "POST" && req.url === "/analytics") {
            let body = "";
            req.on("data", chunk => {
                body += chunk.toString();
            });
            
            req.on("end", async () => {
                try {
                    const { clicks } = JSON.parse(body);
                    console.log("Received analytics data:", clicks);
                    
                    const dirPath = path.join(process.cwd(), 'analytics-data');
                    await fs.promises.mkdir(dirPath, { recursive: true });
                    
                    const filePath = path.join(dirPath, `session-${Date.now()}.json`);
                    await fs.promises.writeFile(filePath, JSON.stringify({ clicks }, null, 2), 'utf-8');                                      
                    
                    show(res, JSON.stringify({ success: true, message: "Data saved successfully" }), 'application/json', 201);
                } catch (error) {
                    show(res, JSON.stringify({ error: "Data processing or writing failed" }), 'application/json', 400);
                }
            });
        }
        
        else {
            show(res, JSON.stringify({ error: "Route Not Found" }), 'application/json', 404);
        }
    } catch (error) {
        show(res, JSON.stringify({ error: "Internal Server Error" }), 'application/json', 500);
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});