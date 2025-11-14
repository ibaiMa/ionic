import { Component } from '@angular/core';
import { IonicModule } from "@ionic/angular";
import { Geolocation } from '@capacitor/geolocation';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})


@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [IonicModule],
})
export class Tab3Page {
  public async GeoServise(){
    alert((await Geolocation.getCurrentPosition()).coords.latitude);
  }
  lat: number | null = null;
  lng: number | null = null;

  constructor() {}

  async getCurrentPosition() {
    console.log('Botón presionado...');

    fetch('https://musika.lhusurbil.eus/fakejson.json')
    .then(response => response.json())
    .then(fotos =>{
      console.log(fotos);
    })
    .catch(error =>{
      console.error(error);
    });

    
  
  }
}
