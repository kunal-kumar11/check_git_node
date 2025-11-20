const express = require('express');
const app = express();

app.get('/', (req, res) => {
    console.log('hello world');
    res.send('Hello World');   // you must send a response
});

const port = 3003;
app.listen(port, () => {
    console.log('server is active on port ' + port);
});
