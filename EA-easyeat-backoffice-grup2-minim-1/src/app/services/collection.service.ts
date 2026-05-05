import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ICollection } from '../models/collection.model';

@Injectable({
  providedIn: 'root',
})
export class CollectionService {
  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  createCollection(data: Partial<ICollection>): Observable<ICollection> {
    return this.http.post<ICollection>(`${this.baseUrl}/collections`, data);
  }

  getCollection(collectionId: string): Observable<ICollection> {
    return this.http.get<ICollection>(`${this.baseUrl}/collections/${collectionId}`);
  }

  getCollections(): Observable<ICollection[]> {
    return this.http.get<ICollection[]>(`${this.baseUrl}/collections`);
  }

  updateCollection(collectionId: string, data: Partial<ICollection>): Observable<ICollection> {
    return this.http.put<ICollection>(`${this.baseUrl}/collections/${collectionId}`, data);
  }

  deleteCollection(collectionId: string): Observable<ICollection> {
    return this.http.delete<ICollection>(`${this.baseUrl}/collections/${collectionId}`);
  }

  getCollectionsByUser(userId: string): Observable<ICollection[]> {
    return this.http.get<ICollection[]>(`${this.baseUrl}/collections/user/${userId}`);
  }

  addItemToCollection(collectionId: string, itemId: string): Observable<ICollection> {
    return this.http.post<ICollection>(
      `${this.baseUrl}/collections/${collectionId}/add-item`,
      { itemId }
    );
  }

  removeItemFromCollection(collectionId: string, itemId: string): Observable<ICollection> {
    return this.http.post<ICollection>(
      `${this.baseUrl}/collections/${collectionId}/remove-item`,
      { itemId }
    );
  }

  addTagToCollection(collectionId: string, tag: string): Observable<ICollection> {
    return this.http.post<ICollection>(
      `${this.baseUrl}/collections/${collectionId}/add-tag`,
      { tag }
    );
  }

  removeTagFromCollection(collectionId: string, tag: string): Observable<ICollection> {
    return this.http.post<ICollection>(
      `${this.baseUrl}/collections/${collectionId}/remove-tag`,
      { tag }
    );
  }
}