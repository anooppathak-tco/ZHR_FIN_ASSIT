sap.ui.define([
	"sap/ui/core/UIComponent",
	"sap/ui/Device",
	"com/zhr_ess033ZHR_Financial_Assistance/model/models"
], function(UIComponent, Device, models) {
	"use strict";

	return UIComponent.extend("com.zhr_ess033ZHR_Financial_Assistance.Component", {

		metadata: {
			manifest: "json"
		},

		/**
		 * The component is initialized by UI5 automatically during the startup of the app and calls the init method once.
		 * @public
		 * @override
		 */
		init: function() {
			// call the base component's init function
			UIComponent.prototype.init.apply(this, arguments);

			// set the device model
			this.setModel(models.createDeviceModel(), "device");
			this.getRouter().initialize();
			try{
				var oUrlService = sap.ushell.Container.getService("URLParsing"),
					oHash = oUrlService.parseShellHash(window.location.hash);
	            if (oHash && oHash.params && oHash.params.Id && !!oHash.params.Id[0]) {
	            	this.getRouter().navTo("approve", { 
	            		Id: oHash.params.Id[0]
	            	});
	            } 
			}
			catch(err)
			{
				debugger;
			}
		}
	});
});