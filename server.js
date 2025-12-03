const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3001;
app.get('/', (req, res) => {
 res.send('Hello Express!');
});
app.listen(PORT, () => console.log(`Server 
running on http://localhost:${PORT}`));