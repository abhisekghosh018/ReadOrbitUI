import { Component, OnInit } from '@angular/core';
import { books } from '../../models/books.model';
import { BookService } from '../../services/book.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-book',
  imports: [CommonModule],
  templateUrl: './book.component.html',
  styleUrl: './book.component.css'
})
export class BookComponent implements OnInit {

  books: books[] = [];

  loading = true;

  constructor(private bookService: BookService) { }

  ngOnInit(): void {

    this.loadAllBooks();

  }


  loadAllBooks() {

    this.bookService.getBooks().subscribe({
      next: (data: books[]) => {

        this.books = data;
        this.loading = false;
        console.log(this.books)
      },
      error: (err) => {
        console.log('Books API ERROR', err);
        this.loading = false
      }
    })
  }

}
