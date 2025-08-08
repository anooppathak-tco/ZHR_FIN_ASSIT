sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/core/Fragment",
	"sap/ui/model/json/JSONModel",
	"sap/ui/model/Filter",
	"sap/m/MessageBox",
	"sap/m/BusyDialog",
	"sap/m/MessageToast",
	"sap/m/Dialog",
	"sap/m/GroupHeaderListItem",
	"sap/m/Button",
], function(Controller, Fragment, JSONModel, Filter, MessageBox, BusyDialog, MessageToast,Dialog,GroupHeaderListItem,Button) {
	"use strict";
	return Controller.extend("com.zhr_ess033ZHR_Financial_Assistance.controller.Approve", {
		onInit: function(oEvt) {
			debugger;
			console.log("ApproveAnoop");
			var oView = this.getView();
			this.appFormLink = "";
			this._oBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
			this.oRouter = this.getOwnerComponent().getRouter();
			this.oRouter.getRoute("approve").attachMatched(this._onRouteMatched, this);
			this.mSrv = this.getOwnerComponent().getModel();
			this.oBusy = new BusyDialog();
			this.oBusy.setBusyIndicatorDelay(0);
			var oModel = new JSONModel();
			oView.setModel(oModel, "requestMdl");
			
			var oModelChild = new JSONModel();
			oView.setModel(oModelChild, "ChildMdl");
			var oModelDis = new JSONModel();
			oView.setModel(oModelDis, "disMdl");
			var oModelAttach = new JSONModel();
			oView.setModel(oModelAttach, "attachModel");
			this.oResourceBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
			
			
			
	
				var fcJsonMdl = new JSONModel({
					"AttachFc": false,
					
					
					"ChildSelFc": false,
					"RelatFc": false,
					"ChildFc": false,
					"RelNameFc": false,
					"DisasterFc": false,
					"DeathIdFc": false,
					"BegdaFc": false
				});
				this.getView().setModel(fcJsonMdl, "fieldControlMdl");
		},
		_onRouteMatched: function(oEvt) {
			var that = this;
			var sRequestId = oEvt.getParameter("arguments").Id;
			this.reqId = sRequestId;
			this.oBusy.open();
			this.mSrv.read("/RequestSet('" + sRequestId + "')", {
				success: function(oData) {
					var	oRequestData = JSON.parse(JSON.stringify(oData));
					oRequestData.Begda = new Date(oRequestData.Begda);
					oRequestData.DisasterDate = new Date(oRequestData.DisasterDate);
					that.getView().getModel("requestMdl").setProperty("/", oRequestData);
					var aFilter = [];
					var oFilter = new Filter("ReqType",sap.ui.model.FilterOperator.EQ, oRequestData.ReqType);
					aFilter.push(oFilter);
					oFilter = new Filter("ReqId",sap.ui.model.FilterOperator.EQ, oRequestData.Id);
					aFilter.push(oFilter);
					switch(oRequestData.ReqType){
						case "10":
							that.mSrv.read("/ChildSet", {
								filters: aFilter,
								success: function(oData2){
									debugger;
									that.getView().getModel("ChildMdl").setData(oData2.results);
								},
								error: function(error2){
									debugger;
									this.oBusy.close();
									var sMessage = "";
									if (error.responseText) {
					                    var oError = JSON.parse(error.responseText);
					                }
					                if (oError && oError.error && oError.error.message && oError.error.message.value) {	
										sMessage = oError.error.message.value;
					                }
					                if (oError && oError.error && oError.error.innererror && oError.error.innererror.errordetails && oError.error.innererror.errordetails.length) {
					                	sMessage = "";
					                	oError.error.innererror.errordetails.forEach(function(item) {
					                		sMessage = sMessage + item.message + "\n" + "\n";
					                	});
					                }
					                MessageBox.error(sMessage);
								} });
								break;
						case "20":
								that.mSrv.read("/ChildSet", {
								filters: aFilter,
								success: function(oData2){
									debugger
									that.getView().getModel("ChildMdl").setData(oData2.results);
								},
								error: function(error2){
									debugger;
									this.oBusy.close();
									var sMessage = "";
									if (error.responseText) {
					                    var oError = JSON.parse(error.responseText);
					                }
					                if (oError && oError.error && oError.error.message && oError.error.message.value) {	
										sMessage = oError.error.message.value;
					                }
					                if (oError && oError.error && oError.error.innererror && oError.error.innererror.errordetails && oError.error.innererror.errordetails.length) {
					                	sMessage = "";
					                	oError.error.innererror.errordetails.forEach(function(item) {
					                		sMessage = sMessage + item.message + "\n" + "\n";
					                	});
					                }
					                MessageBox.error(sMessage);
								} });
								break;
						case "30":
								break;
						case "40":
								that.mSrv.read("/DisasterSet", {
								filters: [oFilter],
								success: function(oData2){
									
									that.getView().getModel("disMdl").setData(oData2.results);
									debugger;
								},
								error: function(error2){
									debugger;
									this.oBusy.close();
									var sMessage = "";
									if (error.responseText) {
					                    var oError = JSON.parse(error.responseText);
					                }
					                if (oError && oError.error && oError.error.message && oError.error.message.value) {	
										sMessage = oError.error.message.value;
					                }
					                if (oError && oError.error && oError.error.innererror && oError.error.innererror.errordetails && oError.error.innererror.errordetails.length) {
					                	sMessage = "";
					                	oError.error.innererror.errordetails.forEach(function(item) {
					                		sMessage = sMessage + item.message + "\n" + "\n";
					                	});
					                }
					                MessageBox.error(sMessage);
								} });
								break;
					}
					
						that.mSrv.read("/AttachmentSet", {
								filters: [oFilter],
								success: function(oData2){
								/*	that.getView().getModel("attachModel").setData(oData2.results);
									for(let i=0;i<oData2.results.length;i++){
										that.getView().getModel("attachModel").setProperty("/"+i+"/url",oData2.results[i].__metadata.media_src);
										if(oData2.results[0].Type === '')
										{
											that.appFormLink = oData2.results[0].url;
										}
									}*/
									var popIndex = -1;
									for(let i=0;i<oData2.results.length;i++){
										oData2.results[i].url = oData2.results[i].__metadata.media_src;
										if(oData2.results[i].Type === '')
										{
											popIndex = i;
											that.appFormLink = oData2.results[i].url;
										}
									}
									if(popIndex > -1){
										oData2.results.splice(popIndex,1);
									}
									that.getView().getModel("attachModel").setData(oData2.results);
									debugger;
								},
								error: function(error2){
									debugger;
									this.oBusy.close();
									var sMessage = "";
									if (error.responseText) {
					                    var oError = JSON.parse(error.responseText);
					                }
					                if (oError && oError.error && oError.error.message && oError.error.message.value) {	
										sMessage = oError.error.message.value;
					                }
					                if (oError && oError.error && oError.error.innererror && oError.error.innererror.errordetails && oError.error.innererror.errordetails.length) {
					                	sMessage = "";
					                	oError.error.innererror.errordetails.forEach(function(item) {
					                		sMessage = sMessage + item.message + "\n" + "\n";
					                	});
					                }
									MessageBox.error(sMessage);
								} });
					
					this.oBusy.close();
				}.bind(this),
				error: function(error) {
					this.oBusy.close();
					var sMessage = "";
					if (error.responseText) {
	                    var oError = JSON.parse(error.responseText);
	                }
	                if (oError && oError.error && oError.error.message && oError.error.message.value) {	
						sMessage = oError.error.message.value;
	                }
	                if (oError && oError.error && oError.error.innererror && oError.error.innererror.errordetails && oError.error.innererror.errordetails.length) {
	                	sMessage = "";
	                	oError.error.innererror.errordetails.forEach(function(item) {
	                		sMessage = sMessage + item.message + "\n" + "\n";
	                	});
	                }
	                MessageBox.error(sMessage);
				}.bind(this)
			});
		},
		onSubmitDialogPress: function () {
			if (!this.oSubmitDialog) {
				this.oSubmitDialog = new Dialog({
					type: sap.m.DialogType.Message,
					title: this._oBundle.getText("Confirm"),
					content: [
						new sap.m.Label({
							text: this._oBundle.getText("ApprovalNote"),
							labelFor: "submissionNote"
						}),
						new sap.m.TextArea("submissionNote", {
							width: "100%",
							placeholder: "Add note (optional)",
							liveChange: function (oEvent) {
								var sText = oEvent.getParameter("value");
								this.oSubmitDialog.getBeginButton().setEnabled(sText.length > 0);
							}.bind(this)
						})
					],
					beginButton: new Button({
						type: sap.m.ButtonType.Emphasized,
						text: "Submit",
						enabled: true,
						press: function () {
							var sText = sap.ui.getCore().byId("submissionNote").getValue();
							this.approveAction(sText,"A");
							this.oSubmitDialog.close();
						}.bind(this)
					}),
					endButton: new Button({
						text: "Cancel",
						press: function () {
							this.oBusy.close();
							this.oSubmitDialog.close();
						}.bind(this)
					})
				});
			}

			this.oSubmitDialog.open();
		},

		onConfirmDialogPress: function () {
			if (!this.oConfirmDialog) {
				this.oConfirmDialog = new Dialog({
					type: sap.m.DialogType.Message,
					title: "Confirm",
					content: [
						new sap.m.TextArea("confirmationNote", {
							width: "100%",
							placeholder: "Add note (mandatory)",
							liveChange: function (oEvent) {
								var sText = oEvent.getParameter("value");
								this.oConfirmDialog.getBeginButton().setEnabled(sText.length > 0);
							}.bind(this)
						})
					],
					beginButton: new Button({
						type: sap.m.ButtonType.Emphasized,
						text: this._oBundle.getText("Submit"),
						enabled: false,
						press: function () {
							var sText = sap.ui.getCore().byId("confirmationNote").getValue();
							this.approveAction(sText,"R");
							this.oConfirmDialog.close();
						}.bind(this)
					}),
					endButton: new Button({
						text:this._oBundle.getText("Cancel"),
						press: function () {
							this.oBusy.close();
							this.oConfirmDialog.close();
						}.bind(this)
					})
				});
			}

			this.oConfirmDialog.open();
		},
		onApprovePress: function(){
			this.oBusy.open();
			this.onSubmitDialogPress();
			
		},
		onRejectPress: function(){
			this.oBusy.open();
			this.onConfirmDialogPress();
		},
		approveAction: function(comments,decision){
			var that = this;
			this.mSrv.callFunction("/ApproveAction" ,{
				method: "GET",
				urlParameters: {
					"ACTION": decision,
					"COMMENT":comments,
					"ID":this.reqId
				}, // function import parameters
                success:   function(oData, response) { 
                	debugger;
                	that.oBusy.close();
                	// SuccessDialog
                	sap.m.MessageBox.show(that._oBundle.getText(decision, $.trim(that.reqId)), {
						icon: sap.m.MessageBox.Icon.SUCCESS,
						title: "Success",
						actions: [sap.m.MessageBox.Action.OK],
						onClose: function(oAction) {
							if (sap.m.MessageBox.Action.OK === oAction) {
								sap.ui.core.BusyIndicator.hide();
								var oCrossAppNavigator = sap.ushell.Container.getService("CrossApplicationNavigation");
								oCrossAppNavigator.toExternal({
									target: {
										shellHash: "#Shell-home"
									}
								});
							}
						}
					});
                	//SuccessDialog ends
                	
                	
                }, // callback function for success
                error: function(oError){
                		that.oBusy.close();
						var sMessage = "";
						if (error.responseText) {
		                    var oError = JSON.parse(error.responseText);
		                }
		                if (oError && oError.error && oError.error.message && oError.error.message.value) {	
							sMessage = oError.error.message.value;
		                }
		                if (oError && oError.error && oError.error.innererror && oError.error.innererror.errordetails && oError.error.innererror.errordetails.length) {
		                	sMessage = "";
		                	oError.error.innererror.errordetails.forEach(function(item) {
		                		sMessage = sMessage + item.message + "\n" + "\n";
		                	});
		                }
		                MessageBox.error(sMessage);
                }  // callback function for error
			})
		},
		handleLinkPress: function(){
			if(this.appFormLink !== ""){
				sap.m.URLHelper.redirect(this.appFormLink);
			}
		},
		getGroupHeader: function(oGroup) {
			return new GroupHeaderListItem({
				title:  "Type" + ": " + oGroup.key,
				upperCase: false
			});
		}
		
			                                                      

	});
});