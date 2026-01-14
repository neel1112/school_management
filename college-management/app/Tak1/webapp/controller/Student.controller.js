sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageToast"
], function(Controller, JSONModel, MessageToast) {
  "use strict";

  return Controller.extend("student.data.controller.Student", {

    isUpdateMode: false,
    currentStudentId: null,



    //GET
    loadStudents: function() {
      fetch("http://localhost:4004/odata/v4/college/Students")
        .then(response => response.json())
        .then(data => this.getView().getModel().setData(data))  //vuiew json model
        .catch(error => {
          console.error('Error loading student data:', error);
          this.getView().getModel().setData({value: []});  //if data not -- then empty array
        });
    },





     //function on the load 
    onInit: function() {
      var oModel = new JSONModel();
      this.getView().setModel(oModel);
      this.loadStudents();
    },



    //PUT
    onUpdateStudent: function(oEvent) {
      var studentId = oEvent.getSource().data("studentId");
      if (!studentId) {
        MessageToast.show("Student ID not found");
        return;
      }
      
      fetch(`http://localhost:4004/odata/v4/college/Students(${studentId})`)
        .then(response => response.json())
        .then(studentData => {
          var oView = this.getView();
          oView.byId("studentIdInput").setValue(studentData.ID || "");
          oView.byId("studentNameInput").setValue(studentData.name || "");       //FETCsH DATA
          oView.byId("studentCourseInput").setValue(studentData.course || "");
          oView.byId("studentCollegeIdInput").setValue(studentData.college_ID || "");
            
          this.isUpdateMode = true;           //covert into true 
          this.currentStudentId = studentId;      //new student id to old student 
          oView.byId("submitButton").setText("Update Student");
          MessageToast.show("Student data loaded. Please modify and submit to update.");
        })
        .catch(error => {
          console.error('Error fetching student data:', error);
          MessageToast.show("Error loading student data");
        });
    },



    //DELETE
    onDeleteStudent: function(oEvent) {
      var oButton = oEvent.getSource();
      var studentId = oButton.data("studentId");
      
      if (!studentId) {
        MessageToast.show("Student ID not found");
        return;
      }
      
      var oView = this.getView();
      var oModel = oView.getModel();      
      
      
      fetch(`http://localhost:4004/odata/v4/college/Students(${studentId})`, {
        method: 'DELETE'
      })
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to delete student');
        }
        MessageToast.show("Student deleted successfully");
        
        this.loadStudents();
      })
      .catch(error => {
        console.error('Error deleting student:', error);
        MessageToast.show("Error deleting student");
      });
    },

    
    //POST
    onSubmitForm: function() {
      var oView = this.getView();
      var oModel = oView.getModel();
      
      var sId = oView.byId("studentIdInput").getValue();
      var sName = oView.byId("studentNameInput").getValue();           
      var sCourse = oView.byId("studentCourseInput").getValue();
      var sCollegeId = oView.byId("studentCollegeIdInput").getValue();
      
      if (!sId || !sName || !sCourse || !sCollegeId) {
        MessageToast.show("Please fill in all fields");
        return;
      }
      
      var oStudentData = { ID: sId, name: sName, course: sCourse, college_ID: sCollegeId };  //form data 
      var sUrl = this.isUpdateMode 
        ? `http://localhost:4004/odata/v4/college/Students(${this.currentStudentId})`
        : "http://localhost:4004/odata/v4/college/Students";
      var sMethod = this.isUpdateMode ? 'PUT' : 'POST';
      var sSuccessMessage = this.isUpdateMode ? "Student updated successfully" : "Student created successfully";
      
      fetch(sUrl, {
        method: sMethod,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(oStudentData)
      })
      .then(response => {
        if (!response.ok) throw new Error(`Failed to ${this.isUpdateMode ? 'update' : 'create'} student`);
        return response.json();
      })
       //after submit 
      .then(data => {
        MessageToast.show(sSuccessMessage);
        this.clearForm();
        this.loadStudents();            
      })
      .catch(error => {
        console.error(`Error ${this.isUpdateMode ? 'updating' : 'creating'} student:`, error);
        MessageToast.show(`Error ${this.isUpdateMode ? 'updating' : 'creating'} student`);
      });
    },



    //CLEAR FORM
    clearForm: function() {
      var oView = this.getView();
      oView.byId("studentIdInput").setValue("");
      oView.byId("studentNameInput").setValue("");
      oView.byId("studentCourseInput").setValue("");
      oView.byId("studentCollegeIdInput").setValue("");
      
      this.isUpdateMode = false;
      this.currentStudentId = null;
      oView.byId("submitButton").setText("Submit");
    },

    onNavBack: function() {
      const oRouter = this.getOwnerComponent().getRouter();
      oRouter.navTo("inapp");
    }

  });
});
