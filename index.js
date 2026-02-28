const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({ message: 'Home page' });
})

// app.use((req, res) => {
//   res.status(404).json({ message: "Page not found" });
// });

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});