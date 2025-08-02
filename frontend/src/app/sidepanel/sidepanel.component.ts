import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';

@Component({
	selector: 'app-sidepanel',
	standalone: true,
	imports: [],
	templateUrl: './sidepanel.component.html',
	styleUrl: './sidepanel.component.css',
	changeDetection: ChangeDetectionStrategy.OnPush
})
export class SidepanelComponent implements OnInit {

	services: any = [
		{expanded: false, category: "Resident Management", children: ["Flats", "Helpdesk Setup", "Helpdesk Tickets", "Amenities", "Renovation Works", "Violation Setup", "Violation Tickets"]},
		{expanded: true, category: "Staff Management", children: ["Roles & Deptartments", "Staff Directory", "Helpers"]},
		{expanded: false, category: "Work Management", children: ["Assets", "Locations", "Work Packages", "Work Scheduler", "Work Logs", "Issues"]},
	]

	constructor() {

	}

	ngOnInit(): void {
		
	}

	toggleExpand(index: number) {
		this.services = this.services.map((ele: any, idx: any) => (
			idx == index ? {...ele, expanded: !ele.expanded} : ele
		))
	}

}
