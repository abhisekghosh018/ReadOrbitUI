import { Component, OnInit } from '@angular/core';
import { author } from '../../models/author.model';
import { AuthorService } from '../../services/author.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-author',
  imports: [CommonModule],
  templateUrl: './author.component.html',
  styleUrl: './author.component.css'
})
export class AuthorComponent implements OnInit {

  authors: author[] = [];

  loading = true;

  constructor(private authorService: AuthorService) { }

  ngOnInit(): void {
    this.loadAllAuthor();
  }


  loadAllAuthor() {
    this.authorService.getAuthor().subscribe({
      next: (data: author[]) => {
        this.authors = data;
        this.loading = false;
        console.log(this.authors)
      },
      error: (err) => {
        console.log('API Error:', err)
        this.loading = false;
      }
    })
  }

}
