import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoaderService {
  private requestCount: number = 0;
  public isLoading$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);

  public show() {
    this.requestCount++;
    if (this.requestCount > 0) {
      this.isLoading$.next(true);
    }
  }

  public hide() {
    if (this.requestCount > 0) {
      this.requestCount--;
    }
    if (this.requestCount === 0) {
      this.isLoading$.next(false);
    }
  }

  public reset() {
    this.requestCount = 0;
    this.isLoading$.next(false);
  }
}
