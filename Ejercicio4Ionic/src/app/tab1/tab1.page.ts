import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { PhotoService, UserPhoto } from '../services/photo.service';

@Component({
  selector: 'app-tab1',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './tab1.page.html',
  styleUrls: ['./tab1.page.scss'],
})
export class Tab1Page implements OnInit {
  photos: UserPhoto[] = [];

  constructor(private photoService: PhotoService) {}

  ngOnInit() {
    this.photos = this.photoService.photos; 
  }
}
