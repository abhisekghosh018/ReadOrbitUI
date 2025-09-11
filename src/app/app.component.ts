import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./shared/layout/header/header.component";
import { LeftPanelComponent } from "./shared/layout/left-panel/left-panel.component";
import { RightPanelComponent } from "./shared/layout/right-panel/right-panel.component";
import { ThemeService } from './shared/service/theme.service';
import { AuthorComponent } from "./features/author/components/author/author.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, LeftPanelComponent, RightPanelComponent, AuthorComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Read-Orbit';
  isDarkMode = false;

  constructor(private themeService: ThemeService) {
    this.themeService.isDarkMode$.subscribe(mode => {
      this.isDarkMode = mode;
    });
  }
}
