sap.ui.define(["sap/ui/core/mvc/Controller"], function (Controller) {
    "use strict";
  
    return Controller.extend("aab.moh.feb26.ui5.controller.ProductDetails", {
      onGoToStoreDetails: function () {
        this.getOwnerComponent().getRouter().navTo("StoreDetails");
      }
    });
  });