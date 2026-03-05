const express = require('express');
const {users} = require('./data/users');

//importing the routes
const usersRouter = require('./routes/users');
const booksRouter = require('./routes/books');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({ message: 'Home page' });
})

app.use('/users', usersRouter);
app.use('/books', booksRouter);

// app.use((req, res) => {
//   res.status(404).json({ message: "Page not found" });
// });

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});