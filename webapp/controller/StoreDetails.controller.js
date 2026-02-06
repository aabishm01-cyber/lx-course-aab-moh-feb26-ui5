sap.ui.define(["sap/ui/core/mvc/Controller"], function (Controller) {
    "use strict";
  
    return Controller.extend("aab.moh.feb26.ui5.controller.StoreDetails", {
      onBackToStoreList: function () {
        this.getOwnerComponent().getRouter().navTo("StoreList");
      },
      onGoToProductDetails: function () {
        this.getOwnerComponent().getRouter().navTo("ProductDetails");
      }
    });
  });