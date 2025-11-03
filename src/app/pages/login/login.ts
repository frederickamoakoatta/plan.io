import { Component } from '@angular/core';
import {ZardButtonComponent} from '@shared/components/button/button.component';
import {NgOptimizedImage} from '@angular/common';
import {ZardInputDirective} from '@shared/components/input/input.directive';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [
    ZardButtonComponent,
    NgOptimizedImage,
    ZardInputDirective,
    RouterLink
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

}
