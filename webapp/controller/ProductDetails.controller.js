sap.ui.define(["sap/ui/core/mvc/Controller"], function (Controller) {
    "use strict";
  
    return Controller.extend("aab.moh.feb26.ui5.controller.ProductDetails", {
      onInit: function () {
        const oRouter = this.getOwnerComponent().getRouter();
        oRouter.getRoute("ProductDetails").attachPatternMatched(this._onRouteMatched, this);
      },
  
      _onRouteMatched: function (oEvent) {
        const sStoreId = oEvent.getParameter("arguments").storeId;
        const sProductId = oEvent.getParameter("arguments").productId;
  
        const oModel = this.getOwnerComponent().getModel("dataModel");
        const aStores = oModel.getProperty("/stores") || [];
  
        const iStoreIndex = aStores.findIndex(s => s.id === sStoreId);
        if (iStoreIndex === -1) return;
  
        const aProducts = aStores[iStoreIndex].products || [];
        const iProductIndex = aProducts.findIndex(p => p.id === sProductId);
        if (iProductIndex === -1) return;
  
        // Bind whole page to the selected product
        this.getView().bindElement({
          path: `/stores/${iStoreIndex}/products/${iProductIndex}`,
          model: "dataModel"
        });
  
        // storeId needed for breadcrumb back
        this._sStoreId = sStoreId;
      },
  
      onNavToStoreList: function () {
        this.getOwnerComponent().getRouter().navTo("StoreList");
      },
  
      onNavBackToStoreDetails: function () {
        this.getOwnerComponent().getRouter().navTo("StoreDetails", {
          storeId: this._sStoreId
        });
      }
    });
  });