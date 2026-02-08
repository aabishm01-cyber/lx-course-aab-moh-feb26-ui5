sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel",
     "aab/moh/feb26/ui5/model/models",
     "sap/ui/Device"
], function (UIComponent, JSONModel, models, Device)  {
    "use strict";

    return UIComponent.extend("aab.moh.feb26.ui5.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // set the device model
            this.setModel(models.createDeviceModel(), "device");
            
                const oAppStateModel = new JSONModel({
                    selectedStore: {}
                  });
                  this.setModel(oAppStateModel, "appStateModel");

            // enable routing
            this.getRouter().initialize();
        }
    });
});