sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel"
], function(Controller, JSONModel) {
  "use strict";

  return Controller.extend("student.data.controller.College", {

    onInit: function() {
   
      var oModel = new JSONModel();
      var oView = this.getView();
      

      fetch("http://localhost:4004/odata/v4/college/Colleges")
        .then(response => {                                    
          if (!response.ok) {
            throw new Error('Network response was not ok');
          }
          return response.json();
        })
        .then(data => {
         
          oModel.setData(data);
          oView.setModel(oModel);
        })
        .catch(error => {
          console.error('Error loading college data:', error);
          
          oModel.setData({value: []});
          oView.setModel(oModel);
        });
    },


  
    onNavBack: function() {
      const oRouter = this.getOwnerComponent().getRouter();
      oRouter.navTo("inapp");
    }

  });
});
