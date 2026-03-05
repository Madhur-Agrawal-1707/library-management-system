const express = require('express');
const { books } = require('../data/books.json');
const {users} = require('../data/users.json');
const router = express.Router();

/** 
 * Route: /books
 * Method: GET
 * Description: Get all the list of the books in the system
 * Access: Public
 * Parameters: None
 */
router.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        data: books
    });
}) 

/** 
 * Route: /books/id
 * Method: GET
 * Description: Get a book by their id in the system
 * Access: Public
 * Parameters: id
 */
router.get('/:id', (req, res) => {
    const {id} = req.params;
    const book = books.find((each) => each.id === id);
    if (!book) {
        return res.status(404).json({
            success: false,
            message: `Book not found with id ${id}` 
        });
    }
    res.status(200).json({
        success: true,
        data: book
    });
});

/** 
 * Route: /books
 * Method: POST
 * Description: Create a book in the system
 * Access: Public
 * Parameters: id, name, author, genre, publicationYear, isbn, availableCopies
 */
router.post('/', (req, res) => {
    const {id, title, author, publishedYear} = req.body;

    //check if all the fields are provided
    if (!id || !title || !author || !publishedYear ) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    //check if the book already exists in the system
    const book = books.find((each) => each.id === id);

    if (book) {
        return res.status(400).json({
            success: false,
            message: `Book already exists with id ${id}`
        });
    }

    //add the new book to the system
    books.push({id, title, author, publishedYear});
    res.status(201).json({
        success: true,
        message: "Book created successfully",
        data: books
    });
});


/**
 * Route: /books/id
 * Method: PUT
 * Description: Update a book by their id in the system
 * Access: Public
 * Parameters: id, title, author, publishedYear
 */

router.put('/:id', (req, res) => {
    const {id} = req.params;
    const {data} = req.body;

    // if (!data || Object.keys(data).length === 0) {
    //     return res.status(400).json({
    //         success: false,
    //         message: "No data provided to update the book"
    //     });
    // }

    //check if the book exists in the system
    const book = books.find((each) => each.id === id);
    if (!book) {
        return res.status(404).json({
            success: false,
            message: `Book not found with id ${id}` 
        });
    }
       
    //update the book details

    const updatedBook = books.map((each) => {
        if (each.id === id) {
            return {...each, ...data};
        } 
        return each;
    });

    res.status(200).json({
        success: true,
        message: "Book updated successfully",
        data: updatedBook
    });
});

/**
 * Route: /books/id
 * Method: DELETE
 * Description: Delete a book by their id in the system
 * Access: Public
 * Parameters: id
 */
router.delete('/:id', (req, res) => {
    const {id} = req.params;
    //check if the book exists in the system
    const book = books.find((each) => each.id === id);
    if (!book) {
        return res.status(404).json({
            success: false,
            message: `Book not found with id ${id}` 
        });
    }
    //delete the book from the system
    const updatedBooks = books.filter((each) => each.id !== id);
    res.status(200).json({
        success: true,
        message: "Book deleted successfully",
        data: updatedBooks
    });
});


/**
 * Route: /books/issued/for-users
 * Method: GET
 * Description: Get all issued books
 * Access: Public
 * Parameters: None
 */

router.get('/issued/for-users', (req, res) => {

    const usersWithIssuedBooks = users.filter((each) => {
        if(each.issuedBooks){
            return each;
        }
    })

    const issuedBooks = [];
    
    usersWithIssuedBooks.forEach((each) => {
        const book = books.find((book) => book.id === each.issuedBooks);

        book.issuedBy = each.name;
        book.issuedDate = each.issuedDate;
        book.returnDate = each.returnDate;

        issuedBooks.push(book);
    });

    if(!issuedBooks === 0){
        return res.status(404).json({
            success: false,
            message: "No books have been issued yet"
        });
    }

    res.status(200).json({
        success: true,
        data: issuedBooks
    });
});

module.exports = router;