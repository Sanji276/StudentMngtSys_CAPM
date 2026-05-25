sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/UIComponent"
], function(Controller, JSONModel, UIComponent) {
    "use strict";

    return Controller.extend("studentscapmui.controller.StudentDetailView", {
        onInit: function() {
            var oViewModel = new JSONModel({
                student: {},
                isLoading: false,
                error: null
            });
            this.getView().setModel(oViewModel, "studentDetail");
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("RouteStudentDetailView").attachPatternMatched(this._onRouteMatched, this);
        },

        onAfterRendering: async function () {

        },

        _onRouteMatched: async function (oEvent) {
            var sStudentId = oEvent.getParameter("arguments").studentId;
            await this.getStudentDetails(sStudentId);
        },

        getStudentDetails: async function (sStudentId) {
            
            var oViewModel = this.getView().getModel("studentDetail");

            //set loading state
            oViewModel.setProperty("/isLoading", true);
            try {
                var oDataModel = this.getOwnerComponent().getModel();

                var oContext = oDataModel.bindContext(
                    `/StudentsSet('${sStudentId}')?$expand=Class,Parents`
                );

                //request the data with expanded associations
                oContext.requestObject().then(function (oData) {

                    oViewModel.setProperty("/student", oData);
                    oViewModel.setProperty("/isLoading", false);

                }).catch(function (oError) {
                    console.error("Error fetching student details:", oError);
                    oViewModel.setProperty("/error", "Failed to load student details.");
                    oViewModel.setProperty("/isLoading", false);
                });

                console.log("Fetching details for student ID:", oViewModel);

            } catch (error) {
                console.error("Unexpected error in getStudentDetails:", error);
                oViewModel.setProperty("/error", "An unexpected error occurred.");
                oViewModel.setProperty("/isLoading", false);
            }
        }

    });
});