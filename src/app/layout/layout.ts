import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { PostService } from '../services/post-service';
import { Post } from '../interfaces/post';
import { LoaderService } from '../services/loader-service';

@Component({
  selector: 'app-layout',
  standalone: false,
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
})
export class Layout implements OnInit, OnDestroy {

  private loaderService = inject(LoaderService);
  private postService = inject(PostService);

  public isLoading$ = this.loaderService.isLoading$;

  public posts: Post[] = [];

  private postSubscription: Subscription;

  ngOnInit(): void {
    this.getPosts();
  }

  private getPosts(): void {
    this.postSubscription = this.postService.getPosts().subscribe(posts => {
      this.posts = posts;
    });
  }

  ngOnDestroy(): void {
    if (this.postSubscription) {
      this.postSubscription.unsubscribe();
    }
  }
}
