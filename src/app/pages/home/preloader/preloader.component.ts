import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-preloader',
  templateUrl: './preloader.component.html',
  standalone: true
})
export class PreloaderComponent implements OnInit, OnDestroy {
  private routerSub?: Subscription;

  ngOnInit() {
    // Hide preloader after initial load
    this.hidePreloader();

    // Also hide preloader after every navigation
    this.routerSub = (window as any).ng?.injector?.get(Router)
      ?.events.subscribe((event: any) => {
        if (event instanceof NavigationEnd) {
          this.hidePreloader();
        }
      });
  }

  hidePreloader() {
    const preloader = document.getElementById('preloder');
    if (preloader) {
      preloader.style.display = 'none';
    }
  }

  ngOnDestroy() {
    if (this.routerSub) {
      this.routerSub.unsubscribe();
    }
  }
}
