const express = require('express');

const app = express();
const PORT = 8000;
//no chs
const books = [
    { id: 1, name: 'book1', author: 'author1' },
    { id: 2, name: 'book2', author: 'author2' },
];

app.get('/books', (req, res) => {
    res.json(books);
});

app.get('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find((e) => e.id === id);
    res.json(book);
});

app.listen(PORT, () => {
    console.log(`server is running in port ${PORT}`);
});
// new cooment for commit
