import { Component } from '@angular/core';
import { HelperCardComponent } from '../helper-card/helper-card.component';
import { HelperDetailedViewComponent } from '../helper-detailed-view/helper-detailed-view.component';
import { Gender, Helper, TypeOfService, VehicleType, DocumentType } from '../interfaces/helper.interface';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';


@Component({
	selector: 'app-helper-overview',
	standalone: true,
	imports: [HelperCardComponent, HelperDetailedViewComponent, RouterModule, FormsModule],
	templateUrl: './helper-overview.component.html',
	styleUrl: './helper-overview.component.css'
})
export class HelperOverviewComponent {
	helpers: Helper[] = []
	addingHelper: boolean = false

	selectedHelper!: Helper;

	sortBy = "name"
	searchText = ""

	filteredHelpers: Helper[] = []

	constructor() {

	}

	ngOnInit(): void {
		let temp: Helper[] = []

		/*
		for (let i = 0; i < 10; i++) {
			let helper: Helper = {
				id: `${Math.round(1000 + (Math.random() * 1000))}`,
				// createdAt?: string,
				// updatedAt?: string,

				photoUrl: "https://upload.wikimedia.org/wikipedia/commons/3/35/Tux.svg",
				typeOfService: TypeOfService.Driver,
				organisationName: "Organanisation name",
				fullName: `Name ${Math.round(1000 + (Math.random() * 1000))}`,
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
		*/

		temp = [
			{
				"id": "d79aaba7-02e7-44e2-918f-1b5c1f38d93c",
				"createdAt": "2025-02-26T03:59:32.503802",
				"updatedAt": "2025-08-05T22:18:34.798548",
				"photoUrl": "https://picsum.photos/678/210",
				"typeOfService": TypeOfService.Cook,
				"organisationName": "Case-Campbell",
				"fullName": "Troy Harvey",
				"languages": [
					"Hindi"
				],
				"gender": Gender.Male,
				"phone": "9970592536",
				"email": "richarddonald@example.com",
				"vehicleType": VehicleType.Auto,
				"vehicleNumber": "8500 BF",
				"kycDetails": {
					"documentType": DocumentType.License,
					"document": "yb77 7082 9905"
				}
			},
			{
				"id": "ede3fd74-1aad-46f2-a476-614bc406f3c4",
				"createdAt": "2025-06-11T06:17:46.697313",
				"updatedAt": "2025-08-05T22:18:34.798815",
				"photoUrl": "https://picsum.photos/784/246",
				"typeOfService": TypeOfService.Driver,
				"organisationName": "Anderson PLC",
				"fullName": "Jessica Hunt",
				"languages": [
					"Hindi",
					"Bengali",
					"English"
				],
				"gender": Gender.Female,
				"phone": "9600596044",
				"email": "edwardsconnor@example.com",
				"vehicleType": VehicleType.None,
				"vehicleNumber": "",
				"kycDetails": {
					"documentType": DocumentType.Aadhaar,
					"document": "0057-4155-9209"
				}
			},
			{
				"id": "de4727e7-e4c5-4e20-9231-0e51ec226881",
				"createdAt": "2025-05-06T06:31:17.286725",
				"updatedAt": "2025-08-05T22:18:34.798990",
				"photoUrl": "https://picsum.photos/972/448",
				"typeOfService": TypeOfService.Maid,
				"organisationName": "Weiss-Jones",
				"fullName": "Heather Banks",
				"languages": [
					"Telugu"
				],
				"gender": Gender.Female,
				"phone": "9576182899",
				"email": "ucasey@example.net",
				"vehicleType": VehicleType.Auto,
				"vehicleNumber": "TQF 895",
				"kycDetails": {
					"documentType": DocumentType.Passport,
					"document": "At046495"
				}
			},
			{
				"id": "ff5193c8-64c5-4182-bc8e-828bf6eb6e2c",
				"createdAt": "2025-07-08T13:18:38.374907",
				"updatedAt": "2025-08-05T22:18:34.799193",
				"photoUrl": "https://picsum.photos/182/922",
				"typeOfService": TypeOfService.Driver,
				"organisationName": "Williams Inc",
				"fullName": "Mary Powers",
				"languages": [
					"English"
				],
				"gender": Gender.Other,
				"phone": "9602399374",
				"email": "dking@example.org",
				"vehicleType": VehicleType.Taxi,
				"vehicleNumber": "2CH 235",
				"kycDetails": {
					"documentType": DocumentType.License,
					"document": "Ac75 9383 1388"
				}
			},
			{
				"id": "922d2e93-d5ae-454c-9fa2-582183cbbb75",
				"createdAt": "2025-03-30T16:34:39.301613",
				"updatedAt": "2025-08-05T22:18:34.799390",
				"photoUrl": "https://dummyimage.com/384x33",
				"typeOfService": TypeOfService.Nurse,
				"organisationName": "Padilla-Stein",
				"fullName": "Kim Martin",
				"languages": [
					"Marathi"
				],
				"gender": Gender.Other,
				"phone": "9612193701",
				"email": "leisaiah@example.net",
				"vehicleType": VehicleType.Auto,
				"vehicleNumber": "52-DS62",
				"kycDetails": {
					"documentType": DocumentType.Aadhaar,
					"document": "5982-6112-9432"
				}
			},
			{
				"id": "d0ceb91e-ed4d-48ff-b7c6-87e78aca6f4b",
				"createdAt": "2025-03-09T16:09:01.770736",
				"updatedAt": "2025-08-05T22:18:34.799589",
				"photoUrl": "https://picsum.photos/18/531",
				"typeOfService": TypeOfService.Cook,
				"organisationName": "Hardy, Smith and Bird",
				"fullName": "Susan Gonzalez",
				"languages": [
					"English"
				],
				"gender": Gender.Female,
				"phone": "9111606877",
				"email": "cmitchell@example.com",
				"vehicleType": VehicleType.Auto,
				"vehicleNumber": "JNT-727",
				"kycDetails": {
					"documentType": DocumentType.Aadhaar,
					"document": "9686-2130-7592"
				}
			},
			{
				"id": "ce2fdbe2-7412-4438-8088-bc75ea26d429",
				"createdAt": "2025-06-20T13:23:35.654675",
				"updatedAt": "2025-08-05T22:18:34.799846",
				"photoUrl": "https://dummyimage.com/401x187",
				"typeOfService": TypeOfService.Cook,
				"organisationName": "Harvey LLC",
				"fullName": "Lisa Bryant",
				"languages": [
					"Bengali",
					"Telugu"
				],
				"gender": Gender.Female,
				"phone": "9370410372",
				"email": "horneselena@example.org",
				"vehicleType": VehicleType.Taxi,
				"vehicleNumber": "912 6YE",
				"kycDetails": {
					"documentType": DocumentType.Passport,
					"document": "Pu468995"
				}
			},
			{
				"id": "f1e46112-96c6-42f7-b39f-48bb5085e47d",
				"createdAt": "2025-08-04T00:38:32.459663",
				"updatedAt": "2025-08-05T22:18:34.800004",
				"photoUrl": "https://placekitten.com/153/719",
				"typeOfService": TypeOfService.Cook,
				"organisationName": "Palmer and Sons",
				"fullName": "Kenneth Jones",
				"languages": [
					"Bengali",
					"Telugu",
					"Tamil"
				],
				"gender": Gender.Male,
				"phone": "9805363976",
				"email": "haley88@example.org",
				"vehicleType": VehicleType.Auto,
				"vehicleNumber": "3KI2580",
				"kycDetails": {
					"documentType": DocumentType.License,
					"document": "FS85 1358 0635"
				}
			},
			{
				"id": "ca635f3e-1695-4b5b-98b1-7be51bea773c",
				"createdAt": "2025-03-12T19:57:34.385159",
				"updatedAt": "2025-08-05T22:18:34.800205",
				"photoUrl": "https://dummyimage.com/963x976",
				"typeOfService": TypeOfService.Driver,
				"organisationName": "Holmes-Jacobs",
				"fullName": "Lawrence Hill",
				"languages": [
					"Hindi"
				],
				"gender": Gender.Male,
				"phone": "9573493429",
				"email": "jacquelinemolina@example.org",
				"vehicleType": VehicleType.Auto,
				"vehicleNumber": "039COL",
				"kycDetails": {
					"documentType": DocumentType.License,
					"document": "VY69 6274 3358"
				}
			},
			{
				"id": "860de87c-f49a-4fc3-b530-ddc2e18f5e94",
				"createdAt": "2025-03-29T06:08:26.854978",
				"updatedAt": "2025-08-05T22:18:34.800393",
				"photoUrl": "https://placekitten.com/54/214",
				"typeOfService": TypeOfService.Maid,
				"organisationName": "Wilkinson Ltd",
				"fullName": "Kelsey Vargas",
				"languages": [
					"Bengali",
					"Tamil",
					"Marathi"
				],
				"gender": Gender.Female,
				"phone": "9659640796",
				"email": "michael99@example.net",
				"vehicleType": VehicleType.Bike,
				"vehicleNumber": "05N AP5",
				"kycDetails": {
					"documentType": DocumentType.License,
					"document": "nx78 2754 4011"
				}
			}
		]


		this.helpers = temp
		this.filteredHelpers = this.helpers
		
		this.sortHelpers()
		this.selectedHelper = this.filteredHelpers[0]

	}

	startAdd() {
		this.addingHelper = true
	}

	stopAdd() {
		this.addingHelper = false
	}

	onHelperSelect(helepr: Helper) {
		console.log(helepr)
		this.selectedHelper = helepr
	}

	sortHelpers() {
		// this.helpers = [...this.helpers].sort((a, b) => a.phone - b.phone)
		// this.helpers = [...this.helpers].sort((a, b) => a.phone.localeCompare(b.phone, undefined, { sensitivity: 'base' }));
		
		if(this.sortBy === "name") {
			this.filteredHelpers = [...this.filteredHelpers].sort((a, b) => a.fullName.localeCompare(b.fullName, undefined, { sensitivity: 'base' }));
		}
		else if(this.sortBy === "employeeId") {
			this.filteredHelpers = [...this.filteredHelpers].sort((a, b) =>   (a.id ?? '').localeCompare(b.id ?? '', undefined, { sensitivity: 'base' }));
		}

		console.log(this.helpers)
	}

	filterHelpers() {
		let filterString = this.searchText.trim().toLowerCase()
		console.log("Filter helper input changed")
		this.filteredHelpers = this.helpers.filter(h => {
			
			let condition = h.fullName.toLowerCase().includes(filterString) ||
			h.id?.toLowerCase().includes(filterString) ||
			h.phone.toLowerCase().includes(filterString) ||
			filterString.length === 0

			return condition
		})
		this.sortHelpers()
		console.log(this.filteredHelpers)
	}

	downloadHelpers() {
		const json = JSON.stringify(this.helpers, null, 4)
		const blob = new Blob([json], { type: "application/json" });
		const url = URL.createObjectURL(blob)

		const a = document.createElement("a")
		a.href = url;
		a.download = "helpers.json"
		a.style.display = "none"
		document.body.appendChild(a)
		a.click();
		document.body.removeChild(a)
		URL.revokeObjectURL(url)
	}
}
