const express = require("express")
const app = express()
const port = 3000

app.use(express.urlencoded({ extended: true }))

app.get("/", (req, res) => {
res.send(`
<html>
<head>
<title>Customer Survey</title>
<style>
body{
background-color:#d3d3d3;
font-family:Arial, sans-serif;
display:flex;
justify-content:center;
align-items:center;
height:100vh;
margin:0;
}
.container{
background:white;
padding:30px 40px;
border-radius:8px;
width:350px;
box-shadow:0 0 10px rgba(0,0,0,0.2);
}
h2{
text-align:center;
margin-bottom:20px;
}
label{
font-weight:bold;
}
input,select,textarea{
width:100%;
padding:8px;
margin-top:5px;
margin-bottom:15px;
border:1px solid #ccc;
border-radius:4px;
}
textarea{
resize:none;
height:80px;
}
button{
width:100%;
padding:10px;
background-color:#333;
color:white;
border:none;
border-radius:4px;
cursor:pointer;
}
button:hover{
background-color:#555;
}
</style>
</head>
<body>
<div class="container">
<h2>Customer Survey</h2>
<form method="POST" action="/submit">

<label>Name</label>
<input type="text" name="name" required>

<label>Email</label>
<input type="email" name="email" required>

<label>Rating</label>
<select name="rating">
<option>Excellent</option>
<option>Good</option>
<option>Average</option>
<option>Poor</option>
</select>

<label>Feedback</label>
<textarea name="feedback"></textarea>

<button type="submit">Submit</button>

</form>
</div>
</body>
</html>
`)
})

app.post("/submit", (req, res) => {
const name = req.body.name
const email = req.body.email
const rating = req.body.rating
const feedback = req.body.feedback

res.send(`
<html>
<head>
<title>Survey Result</title>
<style>
body{
background-color:#d3d3d3;
font-family:Arial, sans-serif;
display:flex;
justify-content:center;
align-items:center;
height:100vh;
margin:0;
}
.container{
background:white;
padding:30px 40px;
border-radius:8px;
width:350px;
box-shadow:0 0 10px rgba(0,0,0,0.2);
text-align:center;
}
p{
margin:10px 0;
}
</style>
</head>
<body>
<div class="container">
<h2>Thank You for Your Feedback</h2>
<p><b>Name:</b> ${name}</p>
<p><b>Email:</b> ${email}</p>
<p><b>Rating:</b> ${rating}</p>
<p><b>Feedback:</b> ${feedback}</p>
</div>
</body>
</html>
`)
})

app.listen(port, () => {
console.log("Server running at http://localhost:3000")
})