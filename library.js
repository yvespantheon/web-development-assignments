class Book {
  constructor(title, author, year) {
    this.title = title;
    this.author = author;
    this.year = year;
    this.available = true; // Defaults to available
  }
}

class Library {
  constructor() {
    this.books = [];
  }

  // Add a new book to the library
  addBook(book) {
    this.books.push(book);
    console.log(`📚 Added: "${book.title}" by ${book.author}`);
  }

  // Borrow a book (marks it unavailable)
  borrowBook(title) {
    const book = this.books.find(b => b.title.toLowerCase() === title.toLowerCase());
    
    if (!book) {
      console.log(`❌ error: "${title}" is not in the library system.`);
      return;
    }
    
    if (!book.available) {
      console.log(`⚠️ Sorry, "${title}" is currently borrowed.`);
      return;
    }

    book.available = false;
    console.log(`✅ Success! You have borrowed "${book.title}".`);
  }

  // Return a book (marks it available)
  returnBook(title) {
    const book = this.books.find(b => b.title.toLowerCase() === title.toLowerCase());

    if (!book) {
      console.log(`❌ Error: "${title}" does not belong to this library.`);
      return;
    }

    if (book.available) {
      console.log(`⚠️ "${book.title}" was already marked as available.`);
      return;
    }

    book.available = true;
    console.log(`🔄 Thank you! "${book.title}" has been returned.`);
  }

  // List all currently available books
  listAvailableBooks() {
    const availableBooks = this.books.filter(b => b.available);
    
    console.log(`\n--- Available Books (${availableBooks.length}) ---`);
    if (availableBooks.length === 0) {
      console.log("No books are currently available.");
      return;
    }
    
    availableBooks.forEach(book => {
      console.log(`• "${book.title}" by ${book.author} (${book.year})`);
    });
    console.log("-----------------------------\n");
  }
}

// --- TEST DRIVE / DEMONSTRATION ---
const myLibrary = new Library();

// 1. Create and Add Books
const book1 = new Book("The Secret Lives of Baba Segi's Wives", "Lola Shoneyin", 2010);
const book2 = new Book("Things Fall Apart", "Chinua Achebe", 1958);
const book3 = new Book("Americanah", "Chimamanda Ngozi Adichie", 2013);

myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);

// 2. List initial available books
myLibrary.listAvailableBooks();

// 3. Borrow a book
myLibrary.borrowBook("Things Fall Apart");

// 4. Try to borrow it again
myLibrary.borrowBook("Things Fall Apart");

// 5. List books again to see the update
myLibrary.listAvailableBooks();

// 6. Return the book
myLibrary.returnBook("Things Fall Apart");

// 7. Final availability check
myLibrary.listAvailableBooks();