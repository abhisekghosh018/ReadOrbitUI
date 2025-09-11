import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_ENDPOINTS } from '../../../utility/api.config';
import { author } from '../models/author.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthorService {

  constructor(private http: HttpClient) { }


  getAuthor(): Observable<author[]> {
    return this.http.get<author[]>(API_ENDPOINTS.getAuthors);
  }
}
