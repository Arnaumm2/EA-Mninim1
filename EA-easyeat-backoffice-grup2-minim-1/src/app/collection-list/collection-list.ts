import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CollectionService } from '../services/collection.service';
import { ICollection } from '../models/collection.model';

@Component({
  selector: 'app-collection-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './collection-list.html',
  styleUrls: ['./collection-list.css']
})
export class CollectionList implements OnInit {
  collections: ICollection[] = [];
  loading = true;
  errorMsg = '';

  constructor(
    private collectionService: CollectionService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadCollections();
  }

  loadCollections(): void {
    this.loading = true;
    this.errorMsg = '';

    this.collectionService.getCollections().subscribe({
      next: (res: any) => {
        console.log('COLLECTIONS:', res);

        if (Array.isArray(res)) {
          this.collections = res;
        } else if (res && res.data) {
          this.collections = res.data;
        } else {
          this.collections = [];
        }

        // 🔥 força render
        this.collections = [...this.collections];

        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.errorMsg = 'Could not load collections.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }
}