sap.ui.define([
	"sap/ui/core/mvc/Controller"
], function(Controller) {
	"use strict";

	return Controller.extend("com.zhr_ess033ZHR_Financial_Assistance.controller.BaseController", {
		getModel: function(sModelName) {
			if (sModelName === "mComponent") {
				return this.getOwnerComponent().getModel("mComponent");
			}
			return this.getView().getModel(sModelName);
		}
	});
});