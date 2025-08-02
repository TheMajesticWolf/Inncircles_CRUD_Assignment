import { Component } from '@angular/core';
import { HelperCardComponent } from '../helper-card/helper-card.component';
import { HelperDetailedViewComponent } from '../helper-detailed-view/helper-detailed-view.component';

@Component({
  selector: 'app-mainpanel',
  standalone: true,
  imports: [HelperCardComponent, HelperDetailedViewComponent],
  templateUrl: './mainpanel.component.html',
  styleUrl: './mainpanel.component.css'
})
export class MainpanelComponent {

}
