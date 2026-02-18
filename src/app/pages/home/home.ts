import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { SeriesService } from '../../services/series.service';
import { Serie } from '../../models/serie';

@Component({
  selector: 'app-home',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {
    series$: Observable<Serie[]>;

  constructor(private seriesService: SeriesService) {
    this.series$ = this.seriesService.getSeries();
  }
}
