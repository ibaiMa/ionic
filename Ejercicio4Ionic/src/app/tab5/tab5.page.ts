import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule, HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-tab5',
  templateUrl: './tab5.page.html',
  styleUrls: ['./tab5.page.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule, HttpClientModule]
})
export class Tab5Page {
  cityName: string = '';
  cityData: any;
  weatherData: any;
  loading = false;
  error = '';

  constructor(private http: HttpClient) {}

  searchCity() {
    if (!this.cityName.trim()) return;

    this.loading = true;
    this.error = '';
    this.cityData = null;
    this.weatherData = null;

    const url = `https://nominatim.openstreetmap.org/search?q=${this.cityName}&format=json&limit=1`;

    this.http.get(url).subscribe({
      next: (res: any) => {
        if (res.length > 0) {
          this.cityData = res[0];
          const lat = this.cityData.lat;
          const lon = this.cityData.lon;

          // Segunda llamada: Open-Meteo
          const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

          this.http.get(weatherUrl).subscribe({
            next: (weatherRes: any) => {
              this.weatherData = weatherRes.current_weather;
              this.loading = false;
            },
            error: (err) => {
              console.error(err);
              this.loading = false;
              this.error = 'Error al obtener el clima';
            }
          });

        } else {
          this.loading = false;
          this.error = 'No se encontró la ciudad';
        }
      },
      error: (err) => {
        this.loading = false;
        this.error = 'Error al buscar la ciudad';
        console.error(err);
      }
    });
  }
}
