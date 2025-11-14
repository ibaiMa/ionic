import { Component } from '@angular/core';
import { IonicModule, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { PhotoService } from '../services/photo.service';
import { Geolocation } from '@capacitor/geolocation';
@Component({
  selector: 'app-tab4',
  templateUrl: './tab4.page.html',
  styleUrls: ['./tab4.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, HttpClientModule]
})
export class Tab4Page {
  fotos: any[] = [];

  constructor(
    private http: HttpClient,
    private toast: ToastController,
    private photoService: PhotoService
  ) {
    this.cargarFotos();
  }

  public cargarFotos() {
    this.http.get<any>(`https://apiostalaritza.lhusurbil.eus/get/ibai`).subscribe({
      next: async (res) => {
        console.log('respuesta de la api', res);

        if (Array.isArray(res)) {
          this.fotos = res;
        } else if (res.fotos && Array.isArray(res.fotos)) {
          this.fotos = res.fotos;
        } else if (res) {
          this.fotos = [res];
        } else {
          this.fotos = [];
        }
        (await this.toast.create({
          message: 'fotos cargadas',
          duration: 1500,
          color: 'success'
        })).present();
      },
    });
  }

  public async tomarYSubirFoto() {
    await this.photoService.addNewToGallery();
    const ultimaFoto = this.photoService.photos[0]; 

    
    const nuevaFoto = {
      izena: 'ibai',
      photo_base64: ultimaFoto.webviewPath, 
      photo_name: `foto_${Date.now()}.jpg`,
      photo_geo:'343434'
    };

 
    this.http.post('https://apiostalaritza.lhusurbil.eus/insert/', nuevaFoto).subscribe({
      next: async () => {
        console.log('foto subida');
        (await this.toast.create({
          message: 'foto subida',
          duration: 1500,
          color: 'success'
        })).present();
      },
    });
  }

  public async borrarFoto(id: number) {
    this.http.delete(`https://apiostalaritza.lhusurbil.eus/delete/${id}`).subscribe({
      next: async () => {
        console.log('Foto borrada correctamente');
        this.fotos = this.fotos.filter(f => f.id !== id);
        (await this.toast.create({
          message: 'Foto borrada correctamente',
          duration: 1500,
          color: 'success'
        })).present();
      },
    });
  }
}
