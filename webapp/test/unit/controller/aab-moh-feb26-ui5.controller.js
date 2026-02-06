/*global QUnit*/

sap.ui.define([
	"aab/moh/feb26/ui5/lxcourseaabmohfeb26ui5/controller/aab-moh-feb26-ui5.controller"
], function (Controller) {
	"use strict";

	QUnit.module("aab-moh-feb26-ui5 Controller");

	QUnit.test("I should test the aab-moh-feb26-ui5 controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
