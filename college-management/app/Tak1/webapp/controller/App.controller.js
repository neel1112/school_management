sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/m/MessageToast"
], function (Controller, MessageToast) {
	"use strict";

	return Controller.extend("student.data.controller.App", {
		onInit() {
			
		},

		onNavToPrincipals() {
			const router = this.getOwnerComponent().getRouter();
			router.navTo("principal");
		},

		onNavToStudents() {
			const router = this.getOwnerComponent().getRouter();
			router.navTo("student");
		},

		onNavToColleges() {
			const router = this.getOwnerComponent().getRouter();
			router.navTo("college");
		},

		onNavToDeepData() {
			const router = this.getOwnerComponent().getRouter();
			router.navTo("deepdata");
		},

		onCollegeIdChange(oEvent) {
			const collegeId = oEvent.getParameter("value");
			const fetchButton = this.getView().byId("fetchButton");
			
			// Enable/disable fetch button based on input
			if (collegeId && collegeId.trim()) {
				fetchButton.setEnabled(true);
			} else {
				fetchButton.setEnabled(false);
			}
		},

		onFetchStudentCount() {
			const collegeIdInput = this.getView().byId("collegeIdInput");
			const fetchButton = this.getView().byId("fetchButton");
			const collegeId = collegeIdInput.getValue().trim();
			
			if (!collegeId) {
				MessageToast.show("Please enter a College ID");
				return;
			}

			const originalText = fetchButton.getText();
			fetchButton.setText("Loading...");
			fetchButton.setEnabled(false);
			
			
			const url = `http://localhost:4004/odata/v4/college/Students?$filter=college_ID eq ${collegeId}&$count=true`;
			

			fetch(url)
				.then(response => {
					if (!response.ok) {
						throw new Error(`HTTP error! status: ${response.status}`);
					}
					return response.json();
				})
				.then(data => {
					const studentCount = data['@odata.count'] || 0;
					fetchButton.setText(`Students: ${studentCount}`);
					MessageToast.show(`Successfully fetched student count for College ID: ${collegeId}`);
				})
				.catch(error => {
					console.error("Error fetching student count:", error);
					fetchButton.setText(originalText);
					MessageToast.show(`Error: ${error.message}`);
				})
				.finally(() => {
					
					fetchButton.setEnabled(true);
				});
		}
	});
});
