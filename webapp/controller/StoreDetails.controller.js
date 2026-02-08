sap.ui.define(["sap/ui/core/mvc/Controller"], function (Controller) {
    "use strict";
  
    return Controller.extend("aab.moh.feb26.ui5.controller.StoreDetails", {
      onInit: function () {
        const oRouter = this.getOwnerComponent().getRouter();
        oRouter.getRoute("StoreDetails").attachPatternMatched(this._onRouteMatched, this);
      },
      
      _onRouteMatched: function (oEvent) {
        const sStoreId = oEvent.getParameter("arguments").storeId;
        const oModel = this.getView().getModel("dataModel");
        const aStores = oModel.getProperty("/stores") || [];
  
        const iIndex = aStores.findIndex(s => s.id === sStoreId);
        if (iIndex === -1) {
          return; // store not found (avoid crash)
        }
  
        // Bind entire view to the selected store object
        this.getView().bindElement({
          path: `/stores/${iIndex}`,
          model: "dataModel"
        });
      },
  
      onNavToStoreList: function () {
        this.getOwnerComponent().getRouter().navTo("StoreList");
      },

      onStatusSelect: function () {
        // No filtering required (homework says no filtering/searching logic)
        // You can keep this empty or store selected key in appStateModel if you have one.
      },
  
      onProductPress: function (oEvent) {
        const oItem = oEvent.getSource();
      const oCtx = oItem.getBindingContext("dataModel");
const sProductId = oCtx.getProperty("id");

const sStoreId = this.getView().getBindingContext("dataModel").getProperty("id");

this.getOwnerComponent().getRouter().navTo("ProductDetails", {
  storeId: sStoreId,
  productId: sProductId
});
      
      }
    });
  });