sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("studentscapmui.controller.DashboardView", {
        onInit() {
            var oInitialData = {
                studentCount: 0,
                classCount: 0,
                isLoading: true,
                error: null
            };
            var oJsonModel = new JSONModel(oInitialData);
            this.getView().setModel(oJsonModel, "dashboard");
        },

        onAfterRendering: async function () {
            await this.getInitialCounts();
        },

        getInitialCounts: async function () {
            var oDataModel = this.getOwnerComponent().getModel();
            var oViewModel = this.getView().getModel("dashboard");

            oViewModel.setProperty("/isLoading", true);

            try {
                debugger;
                const iStudentCount = await oDataModel.bindList("/StudentsSet").requestContexts(0, Infinity).then(aContexts => aContexts.length);
                oViewModel.setProperty("/studentCount", iStudentCount);

                const iClassCount = await oDataModel.bindList("/ClassesSet").requestContexts(0, Infinity).then(aContexts => aContexts.length);
                oViewModel.setProperty("/classCount", iClassCount);

                oViewModel.setProperty("/isLoading", false);
                oViewModel.setProperty("/error", null);
                console.log("Student count loaded successfully:", iStudentCount);
                console.log("Class count loaded successfully:", iClassCount);
                console.log("Current model data:", oViewModel.getData());
            }
            catch (error) {
                console.error("Error occurred while fetching student count:", error);
                oViewModel.setProperty("/studentCount", 0);
                oViewModel.setProperty("/classCount", 0);
                oViewModel.setProperty("/isLoading", false);
                oViewModel.setProperty("/error", error.message);
            }
        }
    });
});