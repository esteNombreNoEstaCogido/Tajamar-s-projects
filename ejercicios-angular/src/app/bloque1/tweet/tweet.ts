import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tweet',
  imports: [FormsModule],
  templateUrl: './tweet.html',
  styleUrl: './tweet.css',
})
export class Tweet {
  tweet = '';
}
