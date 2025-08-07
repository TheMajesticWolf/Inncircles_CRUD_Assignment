import { Component, Input, OnInit } from '@angular/core';
import { Helper, Gender, VehicleType, DocumentType, TypeOfService } from '../interfaces/helper.interface';
import { DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
	selector: 'app-helper-detailed-view',
	standalone: true,
	imports: [DatePipe, RouterModule],
	templateUrl: './helper-detailed-view.component.html',
	styleUrl: './helper-detailed-view.component.css'
})
export class HelperDetailedViewComponent implements OnInit {

	// helper: Helper = {
	// 	// id?: string,
	// 	// createdAt?: string,
	// 	// updatedAt?: string,

	// 	photoUrl: "https://upload.wikimedia.org/wikipedia/commons/3/35/Tux.svg",
	// 	typeOfService: TypeOfService.Driver,
	// 	organisationName: "Organanisation name",
	// 	fullName: "Name 1",
	// 	languages: ["English", "Hindi", "Telugu"],
	// 	gender: Gender.Male,
	// 	phone: "0123456789",
	// 	email: "email@dummy.com",
	// 	vehicleType: VehicleType.Bike,
	// 	vehicleNumber: "TS08AB0123",
	// 	kycDetails: {
	// 		document: "Passport",
	// 		documentType: DocumentType.Aadhaar
	// 	},
	// }

	@Input({required: true}) helper!: Helper

	constructor() {
		// this.helper.createdAt = this.helper.createdAt || new Date().toLocaleString()
	}

	ngOnInit(): void {
		
	}

}
