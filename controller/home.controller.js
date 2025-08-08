sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/core/Fragment",
	"sap/ui/model/json/JSONModel",
	"sap/ui/model/Filter",
	"sap/m/MessageBox",
	"sap/m/BusyDialog",
	"sap/m/MessageToast",
	'sap/m/MessageItem',
	'sap/m/MessageView',
	'sap/m/Button',
	'sap/m/Dialog',
	'sap/m/Bar',
	'sap/m/Title'
], function(Controller, Fragment, JSONModel, Filter, MessageBox, BusyDialog, MessageToast,MessageItem, MessageView, Button, Dialog, Bar, Title) {
	"use strict";

	return Controller.extend("com.zhr_ess033ZHR_Financial_Assistance.controller.home", {
		onInit: function(oEvt) {
			console.log("ApproveAnoop");
			this.errorMsg = [];
			this._pendingUpload1 = false;
			this._pendingUpload2 = false;
			this._oBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
			this.oldRecords = {};
			this.oBusy = new BusyDialog();
			this.oBusy.setBusyIndicatorDelay(0);
			var oModel = new JSONModel();
			this.getView().setModel(oModel, "initiator");
			var oView = this.getView();
			var that = this;
			this.oBusy.open();
			/*this.getOwnerComponent().getModel().attachRequestCompleted(function(oEvent) {
			
			  that.oBusy.close();
			  console.log(oEvent.getParameters("url"));
			  console.log(JSON.parse(oEvent.getParameter("response").responseText).d);
			 });*/
			 this.getOwnerComponent().getModel().attachBatchRequestCompleted(function(oEvent) {
			  that.oBusy.close();
			 });
			this.getOwnerComponent().getModel().read("/InitiatorSet('0000')", {
				success: function(oData) {
					that.getView().getModel("initiator").setData(oData);
				//	that.oBusy.close();
					//	oView.getModel("enamMdl").setProperty("/Employees", enamArr);
				},
				error: function() {
				//	that.oBusy.close();
				}
			});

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

			var fcModelBcnd = new JSONModel();
			this.getView().setModel(fcModelBcnd, "fcModelBcnd");
			this.getOwnerComponent().getModel().read("/FieldControlSet", {
				success: function(oData) {
					that.getView().getModel("fcModelBcnd").setData(oData);
					//that.oBusy.close();
					//	oView.getModel("enamMdl").setProperty("/Employees", enamArr);
				},
				error: function() {
					//that.oBusy.close();
				}
			});
			var dataObject = {
				"disasterArray": [{
					Id: "",
					Name: ""
				}]
			};
			var oModel3 = new sap.ui.model.json.JSONModel();
			oModel3.setData(dataObject);
			this.getView().setModel(oModel3, "disMdl");

			//Model for handling attachment(to get attachments for request types)
			var oModel4 = new sap.ui.model.json.JSONModel();
			this.getView().setModel(oModel4, "attachTypeMdl");
			this.getOwnerComponent().getModel().read("/AttachTypeSet", {
				success: function(oData) {
					that.getView().getModel("attachTypeMdl").setData(oData);
					//that.oBusy.close();
					//	oView.getModel("enamMdl").setProperty("/Employees", enamArr);
				},
				error: function() {
					//that.oBusy.close();
				}
			});
			//client side model for visibilty of attachments,name etc
			var attachDocNameMdl = new JSONModel({
				"doc1Fc": false,
				"doc2Fc": false,
				"doc1Name": "Doc1",
				"doc2Name": "Doc2"
			});
			this.getView().setModel(attachDocNameMdl, "docNameMdl");
			this.reqData = {};

			var reqMdl = new JSONModel();
			this.getView().setModel(reqMdl, "requestMdl");
		},
		onChangeReqType: function(oEvt) {
			this.reqData = {};
			this.getView().getModel("requestMdl").setData({});
			var oUploadCollection1 = this.getView().byId("UploadCollection1");
			var oUploadCollection2 = this.getView().byId("UploadCollection2");
			oUploadCollection1.removeAllItems();
			oUploadCollection2.removeAllItems();
			var fcModelBcnd = this.getView().getModel("fcModelBcnd");
			var fcModel = this.getView().getModel("fieldControlMdl");
			var attachTypeMdl = this.getView().getModel("attachTypeMdl");
			var result = fcModelBcnd.getData().results;
			var sKey = oEvt.getParameters().selectedItem.getKey();
			var item = result.find(item => item.ReqType == sKey);

			fcModel.setProperty("/RelNameFc", item.RelNameFc);
			fcModel.setProperty("/ChildFc", item.ChildFc);
			fcModel.setProperty("/ChildSelFc", item.ChildSelFc);
			fcModel.setProperty("/RelatFc", item.RelatFc);
			fcModel.setProperty("/DisasterFc", item.DisasterFc);
			fcModel.setProperty("/DeathIdFc", item.DeathIdFc);
			fcModel.setProperty("/AttachFc", item.AttachFc);

			if (item.AttachFc === true) {
				var attachTypeArray = attachTypeMdl.getData().results;
				var attachItem = attachTypeArray.filter(attachTypeArray => attachTypeArray.ReqType == sKey);
				var attachDocNameMdl = this.getView().getModel("docNameMdl");
				switch (attachItem.length) {
					case 1:
						attachDocNameMdl.setProperty("/doc2Fc", false);
						attachDocNameMdl.setProperty("/doc2Name", "");
						attachDocNameMdl.setProperty("/doc1Fc", true);
						attachDocNameMdl.setProperty("/doc1Name", attachItem[0].Name);
						attachDocNameMdl.setProperty("/doc1Type", attachItem[0].AttType);
						break;
					case 2:
						attachDocNameMdl.setProperty("/doc2Fc", true);
						attachDocNameMdl.setProperty("/doc2Name", attachItem[1].Name);
						attachDocNameMdl.setProperty("/doc2Type", attachItem[1].AttType);
						attachDocNameMdl.setProperty("/doc1Fc", true);
						attachDocNameMdl.setProperty("/doc1Name", attachItem[0].Name);
						attachDocNameMdl.setProperty("/doc1Type", attachItem[0].AttType);
						break;
					default:
						fcModel.setProperty("/AttachFc", false);
						break;
				}

			}

		},
		onAddRow: function() {

			const model = this.getView().getModel("disMdl");
			const newArray = model.getProperty("/disasterArray").concat({
				Id: "",
				Name: ""
			}, );
			model.setProperty("/disasterArray", newArray, null, true);
		},
		onChangDis: function(oEvt) {
			var selText = oEvt.getParameter("selectedItem").getText();
			var selKey = oEvt.getParameter("selectedItem").getKey();
			const model = this.getView().getModel("disMdl");
			var selTabItem = oEvt.getSource().getSelectedItem().getParent().getParent();
			//var sPath = selTabItem.oBindingContexts.disMdl.sPath
			var index = this.byId('disTable').indexOfItem(selTabItem);
			model.setProperty("/disasterArray/" + index + "/Name/", selText);
			model.setProperty("/disasterArray/" + index + "/Id/", selKey);
			//model.setProperty(sPath,selText );

		},
		handleDelDisaster: function(oEvent) {
			var oTable = oEvent.getSource(),
				oItem = oEvent.getParameter("listItem"),
				sPath = oItem.getBindingContext("disMdl").getPath();
			const model = this.getView().getModel("disMdl");
			var data = model.getProperty("/disasterArray");
			const lastParameter = sPath.split('/').pop();
			data.splice(lastParameter, 1);
			oTable.destroyAggregation('items');
			model.setProperty("/disasterArray", data);
			for (var i = 0; i < data.length; i++) {
				oTable.getItems()[i].getCells()[0].setProperty("value", data[i].Name);
				oTable.getItems()[i].getCells()[0].setProperty("selectedKey", data[i].Id);
			}

			/*	var disItems = model.getProperty("/disasterArray");
				const lastParameter = sPath.split('/').pop();
				disItems.splice(lastParameter,1);
			model.setProperty("/disasterArray",disItems);
			model.updateBindings(true);
			oTable.removeSelections();*/

		},
		onSubmitPress: function(oEvt) {
			this.collectData();
			this.validateData();
			if (this.errorMsg.length === 0) {
				this.submitData();
			}
			else{
				this.displayErrMsg();
			}
		},
		collectData: function() {
			this.reqData = this.getView().getModel("requestMdl").getData();
			var reqDataCont = this.reqData;
			reqDataCont.ReqType = this.byId("reqTypeSel").getSelectedKey();
			switch (reqDataCont.ReqType) {
				case "10":
					reqDataCont.toChildren = [{
						"Id": ""
					}]
					break;
				case "20":
					var idArray = [];
					var selChildrenArray = this.byId("selectedChildList").getSelectedItems();
					var count = selChildrenArray.length;
					for (var i = 0; i < count; i++) {
						let id = selChildrenArray[i].getBindingContext().getObject().Id;
						idArray.push({
							"Id": id
						});

					}
					reqDataCont.toChildren = idArray;
					break;
				case "30":
					reqDataCont.RelatId = this.byId("relativeSel").getSelectedKey();
					reqDataCont.DeathId = this.byId("dthInpId").getValue();
					reqDataCont.toChildren = [{
						"Id": ""
					}]
					break;
				case "40":
					const model = this.getView().getModel("disMdl");
					var data = model.getProperty("/disasterArray");
					reqDataCont.toDisaster = data;
					//reqDataCont.DisasterDate = 
					break;
			}
		},
		validateData: function() {
			var attachTypeMdl = this.getView().getModel("attachTypeMdl");
			var attachTypeArray = attachTypeMdl.getData().results;
			var reqDataCont = this.reqData;
			reqDataCont.ReqType = this.byId("reqTypeSel").getSelectedKey();
			var attachItem = attachTypeArray.filter(attachTypeArray => attachTypeArray.ReqType == reqDataCont.ReqType);
			var arrayLen = attachItem.length;
			
			switch (reqDataCont.ReqType) {
				case "10":
					break;
				case "20":
					if (reqDataCont.toChildren.length === 0){
						//throw error that 0 child selected

						this.errorMsg.push({"type":"Error","title":this._oBundle.getText("NoChildrenSel")});
					//	throw new Error(this._oBundle.getText("NoChildrenSel"));
					}
					if (arrayLen === 2) {
						if (attachItem[1].Obligatory) {
							if (this.getView().byId("UploadCollection2").getItems().length === 0) {
								//throw error
								this.errorMsg.push({"type":"Error","title":this._oBundle.getText("Doc2Mandatory", attachItem[1].Name)});
								MessageToast.show(this._oBundle.getText("Doc2Mandatory", attachItem[1].Name));
						//		throw new Error(this._oBundle.getText("Doc2Mandatory", attachItem[1].Name));
							}

						}
					}
					if (attachItem[0].Obligatory) {
						if (this.getView().byId("UploadCollection1").getItems().length === 0) {
							//throw error
							this.errorMsg.push({"type":"Error","title":this._oBundle.getText("Doc1Mandatory", attachItem[0].Name)});
							MessageToast.show(this._oBundle.getText("Doc1Mandatory", attachItem[0].Name));
						}

					}

					break;
				case "30":
					if (reqDataCont.RelatId !== "" && reqDataCont.DeathId !== "") {} else {
						//throw error
						this.errorMsg.push({"type":"Error","title":this._oBundle.getText("NoDthIdSel")});
					}
					if (arrayLen === 2) {
						if (attachItem[1].Obligatory) {
							if (this.getView().byId("UploadCollection2").getItems().length === 0) {
								//throw error
								this.errorMsg.push({"type":"Error","title":this._oBundle.getText("Doc2Mandatory", attachItem[1].Name)});
								//	MessageToast.show(this._oBundle.getText("Doc2Mandatory", attachItem[1].Name));
							}

						}
					}
					if (attachItem[0].Obligatory || reqDataCont.RelatId === "20") { // If Spouse is selected then Marriage cert is mandatory
						if (this.getView().byId("UploadCollection1").getItems().length === 0) {
							//throw error
							this.errorMsg.push({"type":"Error","title":this._oBundle.getText("Doc1Mandatory", attachItem[0].Name)});
							MessageToast.show(this._oBundle.getText("Doc1Mandatory", attachItem[0].Name));
						}

					}
					break;
				case "40":
					if(this.getView().byId("disDate").getDateValue()){} else{
						this.errorMsg.push({"type":"Error","title":this._oBundle.getText("DateMandatory")});
					}
					if (reqDataCont.toDisaster[0].Name.length > 1) {} else {
						this.errorMsg.push({"type":"Error","title":this._oBundle.getText("NoDisSel")});
					}
					if (arrayLen === 2) {
						if (attachItem[1].Obligatory) {
							if (this.getView().byId("UploadCollection2").getItems().length === 0) {
								//throw error
								this.errorMsg.push({"type":"Error","title":this._oBundle.getText("Doc2Mandatory", attachItem[1].Name)});
								MessageToast.show(this._oBundle.getText("Doc2Mandatory", attachItem[1].Name));
							}

						}
					}
					if (attachItem[0].Obligatory) {
						if (this.getView().byId("UploadCollection1").getItems().length === 0) {
							//throw error
							this.errorMsg.push({"type":"Error","title":this._oBundle.getText("Doc1Mandatory", attachItem[0].Name)});
							MessageToast.show(this._oBundle.getText("Doc1Mandatory", attachItem[0].Name));
						}

					}
					break;
			}
		},
		submitData: function() {
			// Call backend
			var that = this;
			this.reqData.UserAction = "S";
			that.oBusy.open();;
			this.getView().getModel().create("/RequestSet", this.reqData, {
				success: function(oData) {
					var docData = {
						"id": oData.Id,
						"reqType": oData.ReqType,
						"message": "submitSuccess",
						"doc1Type": null,
						"doc2Type":null
					};
					var attachModel = that.getView().getModel("docNameMdl");
					var docModel = new sap.ui.model.json.JSONModel();
					docModel.setData(docData);
					that.getView().setModel(docModel, "ReqDocData");
					var oUploadCollection1 = that.getView().byId("UploadCollection1");
					var oUploadCollection2 = that.getView().byId("UploadCollection2");
					var cFiles1 = oUploadCollection1.getItems().length;
					var cFiles2 = oUploadCollection2.getItems().length;
					if (cFiles1 > 0) {
						docData.doc1Type = attachModel.getProperty("/doc1Type");
						that._pendingUpload1 = true;
						oUploadCollection1.upload();
					} 
					if(cFiles2 > 0){
						docData.doc2Type = attachModel.getProperty("/doc2Type");
						that._pendingUpload2 = true;
						oUploadCollection2.upload();
					}
					if(cFiles1 === 0 && cFiles2 === 0 ){
						
						that.onUploadCompleteFinal();
						
					}
					// everything is OK 
				},
				error: function(err) {
					// some error occuerd 
					var errText = JSON.parse(err.responseText).error.message.value;
					
					that.errorMsg.push({"type":"Error","title":errText});
					//that.oBusy.close();
					that.displayErrMsg();
				},
				async: true, // execute async request to not stuck the main thread
				urlParameters: {} // send URL parameters if required 
			});

		},
		displayErrMsg: function(oEvt){
			var that = this;
				var oMessageTemplate = new MessageItem({
				type: '{type}',
				title: '{title}',
				description: '{description}',
				subtitle: '{subtitle}'
			});
			

			var oModel = new JSONModel();

			oModel.setData(this.errorMsg);

			this.oMessageView = new MessageView({
				showDetailsPageHeader: false,
				
				items: {
					path: "/",
					template: oMessageTemplate
				}
			});




			this.oMessageView.setModel(oModel);
			this.oDialog = new Dialog({
				resizable: true,
				content: this.oMessageView,
				state: 'Error',
				beginButton: new Button({
					press: function () {
						this.getParent().close();
						that.errorMsg = [];
					},
					text: this._oBundle.getText("Close")
				}),
				customHeader: new Bar({
					contentMiddle: [
						new Title({
							text: this._oBundle.getText("Error")
						})
					]
				}),
				contentHeight: "30%",
				contentWidth: "30%",
				verticalScrolling: false
			});
			
			this.oDialog.open();
		},
		onChangeAttachments: function(oEvent) {
			var oUploadCollection = oEvent.getSource();
			/*
			
			var oCustomerHeaderToken = new sap.m.UploadCollectionParameter({
				name: "x-csrf-token",
				value: this.getView().getModel().getSecurityToken()
			});
			oUploadCollection.addHeaderParameter(oCustomerHeaderToken);*/
		},
		onBeforeUploadStarts: function(oEvent) {
			
			// Header Token
			var oCustomerHeaderToken = new sap.m.UploadCollectionParameter({
				name: "x-csrf-token",
				value: this.getView().getModel().getSecurityToken()
			});
			oEvent.getParameters().addHeaderParameter(oCustomerHeaderToken);
			var docData = this.getView().getModel("ReqDocData").getData();
			if(oEvent.getSource().getId().slice(-1) == '1'){
				var docType = docData.doc1Type;
			}
			else{
				docType = docData.doc2Type;
			}
			
			var slugValue = docData.id + "|" + oEvent.getParameter("fileName") + "|" + docData.reqType + "|" + docType ;
			slugValue = encodeURIComponent(slugValue);
			var oCustomerHeaderSlug = new sap.m.UploadCollectionParameter({
				name: "slug",
				value: slugValue
			});
			oEvent.getParameters().addHeaderParameter(oCustomerHeaderSlug);
		},
		onUploadComplete1: function(oEvent) {
			var sUploadedFileName = oEvent.getParameter("files")[0].fileName;
			var statusUpload = oEvent.getParameter("files")[0].status;
			if(statusUpload != '201')
			{
				   var errText = "Error in file upload: "+sUploadedFileName;//JSON.parse(err.responseText).error.message.value;
					
					this.errorMsg.push({"type":"Error","title":errText});
					//that.oBusy.close();
					this.displayErrMsg();
					return;
			}
			var that = this;
			setTimeout(function() {
				var oUploadCollection = this.byId("UploadCollection1");
				for (var i = 0; i < oUploadCollection.getItems().length; i++) {
					if (oUploadCollection.getItems()[i].getFileName() === sUploadedFileName) {
						oUploadCollection.removeItem(oUploadCollection.getItems()[i]);
						break;
					}
				}

				if(that._pendingUpload1 === false){
					return;
				}
				that._pendingUpload1 = false;
				if(that._pendingUpload2 === false){
					that.onUploadCompleteFinal();
				}
			}.bind(this), 1000);
		/*	this._pendingUpload1 = false;
			var oUploadCollection = oEvent.getSource();
			oUploadCollection.removeAllItems();
			if(this._pendingUpload2 === false){
				this.onUploadCompleteFinal();
			}*/
		},
		onUploadComplete2: function(oEvent) {
			var sUploadedFileName = oEvent.getParameter("files")[0].fileName;
			var statusUpload = oEvent.getParameter("files")[0].status;
			if(statusUpload != '201')
			{
				   var errText = "Error in file upload: "+sUploadedFileName;//JSON.parse(err.responseText).error.message.value;
					
					this.errorMsg.push({"type":"Error","title":errText});
					//that.oBusy.close();
					this.displayErrMsg();
					return;
			}
			var that = this;
			setTimeout(function() {
				var oUploadCollection = this.byId("UploadCollection2");
	
				for (var i = 0; i < oUploadCollection.getItems().length; i++) {
					if (oUploadCollection.getItems()[i].getFileName() === sUploadedFileName) {
						oUploadCollection.removeItem(oUploadCollection.getItems()[i]);
						break;
					}
				}
				if(that._pendingUpload2 === false){
					return;
				}
				that._pendingUpload2 = false;
				if(that._pendingUpload1 === false){
					that.onUploadCompleteFinal();}
				
			}.bind(this), 100);
		/*	this._pendingUpload2 = false;
			var oUploadCollection = oEvent.getSource();
			oUploadCollection.removeAllItems();
			if(this._pendingUpload1 === false){
				this.onUploadCompleteFinal();
			}*/
		},
		onUploadCompleteFinal: function() {
			var that = this;
			var docData = this.getView().getModel("ReqDocData").getData();
			sap.m.MessageBox.show(this._oBundle.getText(docData.message, $.trim(docData.id)), {
				icon: sap.m.MessageBox.Icon.SUCCESS,
				title: "Success",
				actions: [sap.m.MessageBox.Action.OK],
				onClose: function(oAction) {
					if (sap.m.MessageBox.Action.OK === oAction) {
						that.oBusy.close();
						var oCrossAppNavigator = sap.ushell.Container.getService("CrossApplicationNavigation");
						oCrossAppNavigator.toExternal({
							target: {
								shellHash: "#Shell-home"
							}
						});
					}
				}
			});
		}

	});
});