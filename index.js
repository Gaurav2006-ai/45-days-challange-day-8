const express = require ("express");
const users= require("./MOCK_DATA.json");

const app= express();
const PORT=3000;

app.get('/api/users', (req, res) => {

return res.json(users);
});
app.route('/api/users/:id').get((req,res)=> {
    const id =Number(req.params.id);
    const user =users.find((user)=> user.id===id);
    return res.json(user);
})




app.listen( PORT,()=>{
    console.log("you started the server")
})