sap.ui.define([
	"sap/ui/test/Opa5",
	"./arrangements/Startup",
	"./NavigationJourney"
], function (Opa5, Startup) {
	"use strict";

	Opa5.extendConfig({
		arrangements: new Startup(),
		viewNamespace: "aab.moh.feb26.ui5.lxcourseaabmohfeb26ui5.view.",
		autoWait: true
	});
});
