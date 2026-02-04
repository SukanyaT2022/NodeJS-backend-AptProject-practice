
const cors = require('cors');
const express = require('express');
const app = express();
const port = 4000;
// this line below chnage json to express
app.use(express.json());

//default api route
app.get('/', (req, res) => {
  res.send('Hello World from Express!');
});


//after first step add below
app.post('/login', (req, res) => {
  const { username, password } = req.body;
if (username === 'admin' && password === '12345') {
  res.json({ success:true, message: 'Login successful' });
}else{
  res.json({success:false, message: 'invalid username or password' });
}
});


app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
