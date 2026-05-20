const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Books ka data
const books = [
  { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "fiction", available: true },
  { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", genre: "fiction", available: true },
  { id: 3, title: "1984", author: "George Orwell", genre: "fiction", available: false },
  { id: 4, title: "A Brief History of Time", author: "Stephen Hawking", genre: "non-fiction", available: true },
  { id: 5, title: "Sapiens", author: "Yuval Noah Harari", genre: "non-fiction", available: true },
  { id: 6, title: "The Hobbit", author: "J.R.R. Tolkien", genre: "fantasy", available: false },
  { id: 7, title: "Harry Potter", author: "J.K. Rowling", genre: "fantasy", available: true },
  { id: 8, title: "Dune", author: "Frank Herbert", genre: "science-fiction", available: true },
  { id: 9, title: "Clean Code", author: "Robert C. Martin", genre: "non-fiction", available: false },
  { id: 10, title: "The Catcher in the Rye", author: "J.D. Salinger", genre: "fiction", available: true },
];

// Books wala API endpoint
app.get('/api/books', (req, res) => {
  const { genre, available } = req.query;
  
  let filteredBooks = [...books];
  
  // Genre filter
  if (genre) {
    filteredBooks = filteredBooks.filter(book => 
      book.genre.toLowerCase() === genre.toLowerCase()
    );
  }
  
  // Available filter
  if (available !== undefined) {
    const isAvailable = available === 'true';
    filteredBooks = filteredBooks.filter(book => 
      book.available === isAvailable
    );
  }
  
  res.json({
    success: true,
    count: filteredBooks.length,
    books: filteredBooks
  });
});

// Home page
app.get('/', (req, res) => {
  res.json({ 
    message: 'Books API chal rahi hai bhai!',
    tryThese: {
      allBooks: '/api/books',
      fictionBooks: '/api/books?genre=fiction',
      availableBooks: '/api/books?available=true',
      availableFiction: '/api/books?genre=fiction&available=true'
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server chalu ho gaya port ${PORT} pe`);
});