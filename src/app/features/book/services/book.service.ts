import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { books } from '../models/books.model';
import { API_ENDPOINTS } from '../../../utility/api.config';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  constructor(private http: HttpClient) { }


  getBooks(pageNumber = 1, pageSize = 25): Observable<books[]> {
    return this.http.get<books[]>(`${API_ENDPOINTS.getbooks}?pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }
}
