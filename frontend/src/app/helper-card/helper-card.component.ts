import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Helper } from '../interfaces/helper.interface';

@Component({
	selector: 'app-helper-card',
	standalone: true,
	imports: [],
	templateUrl: './helper-card.component.html',
	styleUrl: './helper-card.component.css'
})
export class HelperCardComponent implements OnInit {

	@Input({required: true}) helper!: Helper
	@Output() helperSelectEmit = new EventEmitter<Helper>()
	@Input() isSelectedHelper = false

	emitSelectEvent() {
		this.helperSelectEmit.emit(this.helper)
	}

	constructor() {

	}

	ngOnInit(): void {
		
	}

}
