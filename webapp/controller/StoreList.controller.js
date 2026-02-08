sap.ui.define(["sap/ui/core/mvc/Controller"], function (Controller) {
    "use strict";
  
    return Controller.extend("aab.moh.feb26.ui5.controller.StoreList", {
        onStorePress: function (oEvent) {
                const oItem = oEvent.getSource();
                const oCtx = oItem.getBindingContext("dataModel");
                const sStoreId = oItem.getBindingContext("dataModel").getProperty("id");
              
                this.getOwnerComponent().getRouter().navTo("StoreDetails", {
                  storeId: sStoreId
                });
              }});    
        });