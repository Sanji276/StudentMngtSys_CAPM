sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/m/Menu",
    "sap/m/MenuItem",
    "sap/m/MessageToast"
], (Controller, JSONModel, Filter, FilterOperator, Menu, MenuItem, MessageToast) => {
    "use strict";

    return Controller.extend("studentscapmui.controller.StudentListView", {
        onInit() {

        },

        onAfterRendering: async function () {
            await this.getStudentList();
        },

        onNavBack: function () {
            this.getOwnerComponent().getRouter().navTo("RouteDashboardView");
        },

        getStudentList: async function () {
            var oDataModel = this.getOwnerComponent().getModel();
            try {
                const oBinding = oDataModel.bindList("/StudentsSet");
                const aContexts = await oBinding.requestContexts(0, Infinity);
                const aStudents = aContexts.map(context => context.getObject());
                const oViewModel = new JSONModel({ students: aStudents });
                this.getView().setModel(oViewModel, "studentList");
                console.log("Student list loaded successfully:", aStudents);
            } catch (error) {
                console.error("Error occurred while fetching student list:", error);
            }
        },

        onStudentPress: function (oEvent) {
            debugger;

            var oItem = oEvent.getSource();
            var oContext = oItem.getBindingContext("studentList");
            var sStudentId = oContext.getProperty("ID");
            this.getOwnerComponent().getRouter().navTo("RouteStudentDetailView", { studentId: sStudentId });
        },

        onSearchStudents: function (oEvent) {
            debugger;
            var sQuery = oEvent.mParameters.query || oEvent.mParameters.newValue;
            var oList = this.byId("studentTable");
            var oBinding = oList.getBinding("items");
            if (sQuery) {
                var aFilters = [
                    new Filter({
                        filters: [
                            new Filter("Name", FilterOperator.Contains, sQuery),
                            new Filter("RollNumber", FilterOperator.Contains, sQuery),
                            new Filter("Email", FilterOperator.Contains, sQuery)
                        ],
                        and: false
                    })
                ];
                oBinding.filter(aFilters);
            } else {
                oBinding.filter([]);
            }
        },

        onMoreActions: function (oEvent) {

            var oButton = oEvent.getSource();
            this._oSelectedContext = oButton
                .getParent() // HBox
                .getParent() // ColumnListItem
                .getBindingContext("studentList");
            if (!this._oMenu) {
                this._oMenu = new Menu({
                    items: [
                        new MenuItem({
                            text: "Change Status",
                            icon: "sap-icon://edit",
                            press: this.onChangeStatus.bind(this)
                        }),
                        new MenuItem({
                            text: "Delete",
                            icon: "sap-icon://delete",
                            press: this.onDeleteStudent.bind(this)
                        })
                    ]
                });
            }

            this._oMenu.openBy(oButton);
        },

        onChangeStatus: function () {
            var sStudentId = this._oSelectedContext.getProperty("Name");
            MessageToast.show(
                "Change Status for Student ID: " + sStudentId
            );
        },

        onDeleteStudent: function (oEvent) {
            var sStudentId = this._oSelectedContext.getProperty("Name");
            MessageToast.show("Delete Student ID: " + sStudentId);
        },

        formatterStatusIcon: function (sStatus) {
            switch (sStatus) {
                case "Active":
                    return "sap-icon://sys-enter-2";
                case "InActive":
                    return "sap-icon://error";
                case "OnLeave":
                    return "sap-icon://away";
                default:
                    return "sap-icon://question-mark";
            }
        },
        formatterStatusText: function (sStatus) {
            switch (sStatus) {
                case "Active":
                    return "Active Student";
                case "InActive":
                    return "Inactive Student";
                default:
                    return sStatus || "Unknown";
            }
        },
        formatterInitials: function (sName) {
            debugger;
            if (!sName) return "?";
            var aParts = sName.split(" ");
            if (aParts.length >= 2) {
                return (aParts[0].charAt(0) + aParts[1].charAt(0)).toUpperCase();
            }
            return aParts[0].charAt(0).toUpperCase();
        },

        formatterAvatarColor: function (sStatus) {
            switch (sStatus) {
                case "Active": return "Accent6";
                case "InActive": return "Accent1";
                default: return "Accent1";
            }
        },
        formatterStatusState: function (sStatus) {
            switch (sStatus) {
                case "Active": return "Success";
                case "InActive": return "Error";
                default: return "None";
            }
        },

        formatterStatusText: function (sStatus) {
            return sStatus || "Unknown";
        },
    });
});