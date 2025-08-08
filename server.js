const express = require (`express`);
const app = express();
const PORT = 3000;

app.get(`/`,(req,res)=>{
res.send(`
    <!DOCTYPE html>
<head>
    <style>
        body{
            background-color: #f8f8f8;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            text-align: center;
            padding-top: 100px;
            color: #333;
        }
        h1{
            color: rgb(22, 118, 134);
            font-size: large;
            margin-bottom: 12px;
        }
        p{
            font-size: 1rem;
            margin: 6px 0;
        }
    </style>

</head>

<body>
<h1>
    Server Under Maintenance
</h1>

<p>
    We are currently performing schedule maintenance. Please check back Later.
</p>

<p>
    Thank you for your patience!
</p>
</body>
</html>
    

    `);

});

app.listen(PORT,()=> {

console.log(`server is running on http://localhost:${PORT}`);

});

