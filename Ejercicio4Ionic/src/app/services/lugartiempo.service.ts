import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin } from 'rxjs';

export interface LocationResult {
  place_id: number;
  name: string;
  display_name: string;
  lat: string;
  lon: string;
  type: string;
}

export interface OpenMeteoResult {
  current_weather: {
    temperature: number;
    windspeed: number;
    winddirection: number;
  };
}

export interface WttrResult {
  current_condition: {
    temp_C: string;
    weatherDesc: { value: string }[];
    humidity: string;
  }[];
}

export interface CityWeather {
  city: LocationResult;
  openMeteo: OpenMeteoResult;
  wttr: WttrResult;
}

@Injectable({
  providedIn: 'root'
})
export class LugartiempoService {
  constructor(private http: HttpClient) {}

  getLocation(city: string): Observable<LocationResult[]> {
    return this.http.get<LocationResult[]>(`https://nominatim.openstreetmap.org/search?q=${city}&format=json&limit=1`);
  }

  getOpenMeteo(lat: string, lon: string): Observable<OpenMeteoResult> {
    return this.http.get<OpenMeteoResult>(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
  }

  getWttr(city: string): Observable<WttrResult> {
    return this.http.get<WttrResult>(`https://wttr.in/${city}?format=j1`);
  }

  getCityWeather(city: string): Observable<CityWeather> {
    return new Observable(subscriber => {
      this.getLocation(city).subscribe({
        next: locations => {
          if (!locations.length) {
            subscriber.error('No se encontró la ciudad');
            return;
          }
          const cityData = locations[0];
          forkJoin({
            openMeteo: this.getOpenMeteo(cityData.lat, cityData.lon),
            wttr: this.getWttr(city)
          }).subscribe({
            next: weatherData => {
              subscriber.next({
                city: cityData,
                openMeteo: weatherData.openMeteo,
                wttr: weatherData.wttr
              });
              subscriber.complete();
            },
            error: () => subscriber.error('Error al obtener los datos meteorológicos')
          });
        },
        error: () => subscriber.error('Error al buscar la ciudad')
      });
    });
  }
}
