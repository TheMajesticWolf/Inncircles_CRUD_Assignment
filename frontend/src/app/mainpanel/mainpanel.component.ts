import { Component, OnInit } from '@angular/core';
import { HelperCardComponent } from '../helper-card/helper-card.component';
import { HelperDetailedViewComponent } from '../helper-detailed-view/helper-detailed-view.component';
import { HelperAddFormComponent } from '../helper-add-form/helper-add-form.component';
import { RouterModule } from '@angular/router';
import { Gender, Helper, TypeOfService, VehicleType, DocumentType } from '../interfaces/helper.interface';

@Component({
	selector: 'app-mainpanel',
	standalone: true,
	imports: [HelperCardComponent, HelperDetailedViewComponent, HelperAddFormComponent, RouterModule],
	templateUrl: './mainpanel.component.html',
	styleUrl: './mainpanel.component.css'
})
export class MainpanelComponent implements OnInit {

	addingHelepr: boolean = false
	helpers: Helper[] = []

	selectedHelper!: Helper;

	constructor() {

	}

	ngOnInit(): void {
		let temp: Helper[] = []

		for (let i = 0; i < 10; i++) {
			let helper: Helper = {
				id: `${Math.round(1000 + (Math.random() * 1000))}`,
				// createdAt?: string,
				// updatedAt?: string,

				photoUrl: "https://upload.wikimedia.org/wikipedia/commons/3/35/Tux.svg",
				typeOfService: TypeOfService.Driver,
				organisationName: "Organanisation name",
				fullName: `Name ${i}`,
				languages: ["English", "Hindi", "Telugu"],
				gender: Gender.Male,
				phone: `${Math.round(Math.random() * 1e10)}`,
				email: "email@dummy.com",
				vehicleType: VehicleType.Bike,
				vehicleNumber: "TS08AB0123",
				kycDetails: {
					document: "Passport",
					documentType: DocumentType.Aadhaar
				},
			}
			temp.push(helper)
		}

		this.helpers = temp
		this.selectedHelper = this.helpers[0]


	}

	startAdd() {
		this.addingHelepr = true
	}

	stopAdd() {
		this.addingHelepr = false
	}

	onHelperSelect(helepr: Helper) {
		console.log(helepr)
		this.selectedHelper = helepr
	}

}
