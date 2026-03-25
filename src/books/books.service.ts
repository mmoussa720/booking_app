import { Injectable } from '@nestjs/common';
let books = ['book1', 'book2', 'book3'];

@Injectable()
export class BooksService {

  constructor() {}
  fetchBooks() {
    return books;
  }
  addNewBooks(book: string) {
    return books.push(book);
  }
  deleteBooks(book: string) {
    books.splice(books.indexOf(book),1);
    return books;
  }
  updateBook(book:string,newBook:string){
    let index:number=books.indexOf(book);
    books[index]=newBook;
    return books;
  }
}
