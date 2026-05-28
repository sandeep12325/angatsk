import { Component } from '@angular/core';
import { renderHtmlusertable } from '../utils/htmlUnitils';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-html',
  standalone: true,
  imports: [],
  templateUrl: './html.component.html',
  styleUrl: './html.component.scss'
})
export class HtmlComponent {

  constructor(public _htmlser: renderHtmlusertable, private domSanitizer: DomSanitizer) {

  }
  html!: SafeHtml
  ngOnInit() {
    this.html = this.domSanitizer.bypassSecurityTrustHtml(this._htmlser.createHtmltable())
  }

}
