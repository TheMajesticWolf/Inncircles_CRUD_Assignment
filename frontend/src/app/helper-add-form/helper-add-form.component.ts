import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, FormControl, FormGroupName, FormGroup, Validators, FormArray } from '@angular/forms';
import { Helper, DocumentType, Gender, KYCDetails, TypeOfService, VehicleType } from '../interfaces/helper.interface';
import { JsonPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatStepperModule} from '@angular/material/stepper';
import {MatButtonModule} from '@angular/material/button';
import { StepperSelectionEvent } from '@angular/cdk/stepper';
import { HelperService } from '../services/helper.service';
import { APIResponse } from '../interfaces/apiResponse.interface';
@Component({
	selector: 'app-helper-add-form',
	standalone: true,
	imports: [ReactiveFormsModule, JsonPipe, RouterLink, MatInputModule, MatFormFieldModule, MatStepperModule, MatButtonModule],
	templateUrl: './helper-add-form.component.html',
	styleUrl: './helper-add-form.component.css'
})
export class HelperAddFormComponent implements OnInit {

	helperAddForm!: FormGroup;

	isLinear = false

	constructor(private formBuilder: FormBuilder, private helperService: HelperService, private router: Router) {

	}

	typeOfService = TypeOfService
	vehicleType = VehicleType
	gender = Gender
	documentType = DocumentType

	step = 0

	ngOnInit(): void {
		
		this.helperAddForm = this.formBuilder.group({

			step_0: this.formBuilder.group({
				
				photoUrl:				[""],
				typeOfService:			[TypeOfService.Driver],
				organisationName:		["", Validators.required],
				fullName:				["", Validators.required],
				languages:				this.formBuilder.array([]),
				gender:					[Gender.Male],
				phone:					["", Validators.required],
				email:					[""],
				vehicleType:			[VehicleType.None],
				vehicleNumber:			[""],
				kycDetails:				this.formBuilder.group({
					documentType:		[DocumentType.Aadhaar],
					document:			[""]
				}),

			}),

			step_1: this.formBuilder.group({
				additionalDocs:			[""]
			})

		})

	}

	next() {
		if(this.step + 1 < 3) { this.step++ }
		
	}

	prev() {
		if(this.step - 1 >= 0) { this.step-- }
	}

	onSubmit() {

		console.log(this.helperAddForm)

		this.helperAddForm.markAllAsTouched()

		for(let child of Object.keys(this.helperAddForm.controls)) {
			if(this.helperAddForm.get(child)?.invalid) {
				let val = parseInt(child.split("_")[1])
				this.step = val
			}
		}

		const step0 = this.helperAddForm.get("step_0") as FormGroup;
		const step1 = this.helperAddForm.get("step_1") as FormGroup;

		if (step0.invalid || step1.invalid) {
			alert("Fill correct information");
			return;
		}


		console.log(this.helperAddForm.value)
		// console.log(this.helperAddForm.controls["languages"] as FormArray)
		alert(JSON.stringify(this.helperAddForm.value))

		this.helperService.addHelper(this.helperAddForm.value).subscribe({
			next: (response: APIResponse<Helper>) => {
				console.log(`Added new helper: ${JSON.stringify(response.data, null, 4)}`)

				if(response.success) {
					alert("User added successfully")
					this.router.navigate(["/dashboard", "staff-management", "helpers"])
				}

			},

			error: (err) => {
				console.log(`Error adding helper: ${(err as Error).message}`)
			}
		})

		// this.helperAddForm.reset()

	}

	onImageFilePick(event: Event) {
		let element = event.target as HTMLInputElement
		// console.log(element.files?.item(0))

		this.helperAddForm.patchValue({
			photoUrl: element.files?.item(0)?.name
		})
	}
	
	onKYCFilePick(event: Event) {
		let element = event.target as HTMLInputElement
		console.log(element.files?.item(0))

		this.helperAddForm.patchValue({
			step_0: {
				kycDetails: {
					...this.helperAddForm.value.kycDetails,
					document: element.files?.item(0)?.name,
					documentType: this.helperAddForm.value.step_0.kycDetails.documentType
				}
			}
		})
	}


	onAdditionalDocsPick(event: Event) {
		let element = event.target as HTMLInputElement
		// console.log(element.files?.item(0))

		this.helperAddForm.patchValue({
			kycDetails: {
				...this.helperAddForm.value.kycDetails,
				document: element.files?.item(0)?.name
			}
		})
	}

	get languages() {
		// console.log("HErehbadaj")
		// console.log(this.helperAddForm.controls["step_0"].get("languages") as FormArray)
		return this.helperAddForm.controls["step_0"].get("languages") as FormArray
	}

	onLanguageChange(event: Event) {
		let e = event.target as HTMLSelectElement
		this.languages.clear()
		Array.from(e.selectedOptions).forEach((option) => {
			this.languages.push(new FormControl(option.value))
		})
		// console.log(event)
		// this.languages.push(e.value)
		// console.log(this.languages)
	}

	handleStepperChange(e: StepperSelectionEvent) {
		console.log(e)
		this.step = e.selectedIndex

	}

}
