//junta todos od componentes
import { Component } from '@angular/core';
import { HeaderComponent } from './app/header/header';
import { BannerComponent } from './app/banner/banner';
import { ContentComponent } from './app/content/content';
import { FooterComponent } from './app/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, BannerComponent, ContentComponent, FooterComponent],
  templateUrl: './app/app.component.html',
  styleUrl: './app/app.component.css'
})
export class AppComponent {

}