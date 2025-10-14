import { Component, OnInit } from '@angular/core';
import { books } from '../../models/books.model';
import { BookService } from '../../services/book.service';
import { CommonModule } from '@angular/common';
import { errorContext } from 'rxjs/internal/util/errorContext';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
declare var bootstrap: any;

@Component({
  selector: 'app-book',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './book.component.html',
  styleUrl: './book.component.css'
})
export class BookComponent implements OnInit {

  selectedField = 'title';
  searchText = '';
  books: books[] = [];
  totalCount = 0;
  loading = true;
  currentPage = 1;
  pageSize = 8;
  pagedBooks: books[] = [];
  totalPages: number[] = [];

  constructor(private bookService: BookService) { }

  ngOnInit(): void {

    this.loadAllBooks(this.currentPage, this.pageSize);

  }


  loadAllBooks(pageNumber: number, pageSize: number,) {
    this.bookService.getBooks(pageNumber, pageSize).subscribe({
      next: (data: books[]) => {

        this.books = data;
        this.loading = false;
        this.totalCount = data.length > 0 ? data[0].totalCount : 0;
        console.log(this.books)
        this.setupPagination();

      },
      error: (err) => {
        console.log('Books API ERROR', err);
        this.loading = false
      }
    })
  }


  setPage(pageNum: number) {

    this.currentPage = pageNum;
    const startIndex = (pageNum - 1) * this.pageSize;
    const endIndex = Math.min(startIndex + this.pageSize, this.books.length);
    this.pagedBooks = this.books.slice(startIndex, endIndex);

    this.loadAllBooks(this.currentPage, this.pageSize);
  }

  setupPagination() {
    const pageCount = Math.ceil(this.totalCount / this.pageSize);
    this.totalPages = Array.from({ length: pageCount }, (_, i) => i + 1);
  }


  onSerch() {
    debugger
    if (this.searchText != '') {
      this.loading = true;
      const title = this.selectedField === 'title' ? this.searchText : '';
      const author = this.selectedField === 'author' ? this.searchText : '';

      this.bookService.searchBooks(title, author).subscribe({
        next: (data: books[]) => {
          this.books = data;
          this.loading = false;

        },
        error: (err) => {
          console.log('Book API --Search Error');
          this.loading = false;
        }
      })
    }
    else {
      alert('Please enter a valid search option');
    }
  }
  onCheck() {
    this.searchText = '';
  }



  openReviewModal(book: any) {


    const modalEl = document.getElementById('reviewModal');
    const modal = new bootstrap.Modal(modalEl);
    modal.show();
  }
}
