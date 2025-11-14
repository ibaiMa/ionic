import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { PhotoService } from '../services/photo.service';

@Component({
  selector: 'app-tab2',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './tab2.page.html',
  styleUrls: ['./tab2.page.scss'],
})
export class Tab2Page {
  constructor(private photoService: PhotoService) {}

  get photos() {
    return this.photoService.photos; // acceso directo
  }

  async takePhoto() {
    await this.photoService.addNewToGallery();
  }
}
