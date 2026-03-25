import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
} from '@nestjs/common';
import { BooksService } from './books.service';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}
  @Get()
  fecthAllBooks() {
    return this.booksService.fetchBooks();
  }
  @Post()
  createNewBooks(@Body() { book }: { book: string }) {
    return this.booksService.addNewBooks(book);
  }
  @Delete(':book')
  deleteBook(@Param('book') { book }: { book: string }) {
    return this.booksService.deleteBooks(book);
  }
  @Put(':book')
  updateBook(@Param('book') oldBook:string,@Body() {newBook}:{newBook:string}) {
    return this.booksService.updateBook(oldBook,newBook);
  }
}