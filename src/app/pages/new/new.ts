import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SeriesService } from '../../services/series.service';
import { Serie } from '../../models/serie';

@Component({
  selector: 'app-new',
  imports: [ReactiveFormsModule],
  templateUrl: './new.html',
  styleUrl: './new.css',
})
export class NewComponent {
  form = new FormGroup({
    title: new FormControl('', { 
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)]
    }),
    channel: new FormControl('', { 
      nonNullable: true,
      validators: [Validators.required]
    }),
    rating: new FormControl<number | null>(null, { 
      validators: [Validators.required, Validators.min(0), Validators.max(10)]
    })
  });

  mensajeExito = '';
  error = '';

  constructor(
    private seriesService: SeriesService,
    private router: Router
  ) {}

  get title() { return this.form.controls.title; }
  get channel() { return this.form.controls.channel; }
  get rating() { return this.form.controls.rating; }

  save() {
    if (this.form.invalid) {
      return;
    }

    const payload: Omit<Serie, 'id'> = {
      title: this.form.controls.title.value,
      channel: this.form.controls.channel.value,
      rating: Number(this.form.controls.rating.value)
    };

    this.seriesService.createSerie(payload).subscribe({
      next: (response) => {
        this.mensajeExito = `¡Serie creada! ID: ${response.id}`;
        setTimeout(() => {
          this.router.navigate(['/home']);
        }, 2000);
      },
      error: (e) => {
        this.error = 'Error al crear la serie';
        console.error('Error guardando:', e);
      }
    });
  }
}
