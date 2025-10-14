import { Routes } from '@angular/router';
import { AuthorComponent } from './features/author/components/author/author.component';
import { BookComponent } from './features/book/components/book/book.component';
import { BookDetailsComponent } from './features/book/book-details/book-details.component';

export const routes: Routes = [

 { path: '', redirectTo: '/books', pathMatch: 'full' },
 { path: 'authors', component: AuthorComponent },
 { path: 'books', component: BookComponent },
 { path: 'bookDetails/:id', component: BookDetailsComponent }
];
