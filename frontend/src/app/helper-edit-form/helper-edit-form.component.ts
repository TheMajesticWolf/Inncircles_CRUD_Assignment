import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, FormControl, FormGroupName, FormGroup, Validators, FormArray } from '@angular/forms';
import { Helper, DocumentType, Gender, KYCDetails, TypeOfService, VehicleType } from '../interfaces/helper.interface';
import { JsonPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatStepperModule} from '@angular/material/stepper';
import {MatButtonModule} from '@angular/material/button';
import { StepperSelectionEvent } from '@angular/cdk/stepper';
@Component({
	selector: 'app-helper-edit-form',
	standalone: true,
	imports: [ReactiveFormsModule, JsonPipe, RouterLink, MatInputModule, MatFormFieldModule, MatStepperModule, MatButtonModule],
	templateUrl: './helper-edit-form.component.html',
	styleUrl: './helper-edit-form.component.css'
})
export class HelperEditFormComponent implements OnInit {

	helperEditForm!: FormGroup;

	isLinear = false

	constructor(private formBuilder: FormBuilder, private route: ActivatedRoute) {

	}

	typeOfService = TypeOfService
	vehicleType = VehicleType
	gender = Gender
	documentType = DocumentType

	step = 0

	helperId: string = ""

	ngOnInit(): void {

		this.helperId = this.route.snapshot.paramMap.get("_id")!
		
		this.helperEditForm = this.formBuilder.group({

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
		if(this.step + 1 < 2) { this.step++ }
		
	}

	prev() {
		if(this.step - 1 >= 1) { this.step-- }
	}

	onSubmit() {

		this.helperEditForm.markAllAsTouched()

		for(let child of Object.keys(this.helperEditForm.controls)) {
			if(this.helperEditForm.get(child)?.invalid) {
				let val = parseInt(child.split("_")[1])
				this.step = val
			}
		}


		


		if((this.helperEditForm.pristine && !this.helperEditForm.touched) || (this.helperEditForm.touched && this.helperEditForm.invalid)) {
			console.log("here 11111")
			alert("Fill correct information")
			this.helperEditForm.markAllAsTouched()
			return
		}

		console.log(this.helperEditForm.value)
		// console.log(this.helperEditForm.controls["languages"] as FormArray)
		alert(JSON.stringify(this.helperEditForm.value))

		this.helperEditForm.reset()


	}

	onImageFilePick(event: Event) {
		let element = event.target as HTMLInputElement
		// console.log(element.files?.item(0))

		this.helperEditForm.patchValue({
			photoUrl: element.files?.item(0)?.name
		})
	}
	
	onKYCFilePick(event: Event) {
		let element = event.target as HTMLInputElement
		// console.log(element.files?.item(0))

		this.helperEditForm.patchValue({
			kycDetails: {
				...this.helperEditForm.value.kycDetails,
				document: element.files?.item(0)?.name
			}
		})
	}


	onAdditionalDocsPick(event: Event) {
		let element = event.target as HTMLInputElement
		// console.log(element.files?.item(0))

		this.helperEditForm.patchValue({
			kycDetails: {
				...this.helperEditForm.value.kycDetails,
				document: element.files?.item(0)?.name
			}
		})
	}

	get languages() {
		// console.log(this.helperEditForm.controls["languages"] as FormArray)
		return this.helperEditForm.controls["step_0"].get("languages") as FormArray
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
