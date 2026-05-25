sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (
    Controller,
    JSONModel,
    MessageToast,
    MessageBox
) {
    "use strict";

    return Controller.extend("studentscapmui.controller.StudentCreateView", {

        onInit: function () {

            // Local JSON Model
            var oStudentModel = new JSONModel({
                RollNumber: "",
                Name: "",
                Age: null,
                Email: "",
                PhoneNumber: "",
                EnrollmentDate: null,
                Status: "Active",
                Class_ID: "",

                Parents: [
                    {
                        Name: "",
                        Relationship: "Father",
                        PhoneNumber: "",
                        Email: ""
                    }
                ]
            });

            var oRelationshipModel = new JSONModel({
                relationships: [
                    { key: "Father", text: "Father" },
                    { key: "Mother", text: "Mother" },
                    { key: "Brother", text: "Brother" },
                    { key: "Sister", text: "Sister" },
                    { key: "Guardian", text: "Guardian" }
                ]
            });

            this.getView().setModel(oStudentModel, "studentModel");
            this.getView().setModel(oRelationshipModel, "relationshipModel");
        },

        onNavBack: function () {
            this.getOwnerComponent().getRouter().navTo("RouteStudentListView");
        },

        // Add Parent Row
        onAddParent: function () {
            var oModel = this.getView().getModel("studentModel");
            var aParents = oModel.getProperty("/Parents");
            aParents.push({
                Name: "",
                Relationship: "Father",
                PhoneNumber: "",
                Email: ""
            });
            oModel.setProperty("/Parents", aParents);
        },

        onRemoveParent: function (oEvent) {
            var oModel = this.getView().getModel("studentModel");
            var aParents = oModel.getProperty("/Parents");
            var iIndex = oEvent.getSource().getBindingContext("studentModel").getPath().split("/").pop();
            aParents.splice(iIndex, 1);
            oModel.setProperty("/Parents", aParents);

            if (aParents.length === 0) {
                this.onAddParent();
            }
        },

        // Save Student
        onSave: function () {
            var oView = this.getView();
            var oStudentModel = oView.getModel("studentModel");

            if (!oStudentModel) {
                console.error("studentModel not found!");
                MessageBox.error("Model not initialized");
                return;
            }

            var oData = oStudentModel.getData();
            console.log("Student Data:", oData); // Log the data

            // Basic Validation
            if (!oData.RollNumber || !oData.Name) {
                MessageBox.error("Roll Number and Student Name are required.");
                return;
            }

            if (!oData.Class_ID) {
                MessageBox.error("Please select a class.");
                return;
            }

            // Show confirmation
            MessageBox.confirm("Are you sure you want to create this student?", {
                title: "Confirm Save",
                onClose: function (sAction) {
                    if (sAction === MessageBox.Action.OK) {
                        this._createStudent(oData);
                    }
                }.bind(this)
            });
        },

        _createStudent: async function (oData) {
            try {
                // Get OData Model
                var oODataModel = this.getOwnerComponent().getModel();

                if (!oODataModel) {
                    console.error("OData Model not found!");
                    MessageBox.error("Data model not available");
                    return;
                }

                // Prepare payload
                var oPayload = {
                    RollNumber: oData.RollNumber,
                    Name: oData.Name,
                    Age: parseInt(oData.Age) || 0,
                    Email: oData.Email,
                    PhoneNumber: oData.PhoneNumber,
                    EnrollmentDate: oData.EnrollmentDate,
                    Status: oData.Status || "Active",
                    Class_ID: oData.Class_ID
                };
                // Show busy indicator
                sap.ui.core.BusyIndicator.show();

                // Create student using Promise
                await new Promise(function (resolve, reject) {
                    oODataModel.create("/StudentsSet", oPayload, {
                        success: function (oResult) {
                            console.log("Student created:", oResult);
                            resolve(oResult);
                        },
                        error: function (oError) {
                            console.error("Error creating student:", oError);
                            reject(oError);
                        }
                    });
                });

                // Create parents if any
                if (oData.Parents && oData.Parents.length > 0) {
                    console.log("Creating parents...");
                    for (var i = 0; i < oData.Parents.length; i++) {
                        var oParent = oData.Parents[i];
                        if (oParent.Name) { // Only create if name is provided
                            await this._createParent(oParent);
                        }
                    }
                }

                sap.ui.core.BusyIndicator.hide();
                MessageToast.show("Student created successfully!");

                // Navigate back to list
                this.onCancel();

            } catch (oError) {
                sap.ui.core.BusyIndicator.hide();
                console.error("Error:", oError);

                var sErrorMessage = "Failed to create student";
                if (oError.responseText) {
                    try {
                        var oResponse = JSON.parse(oError.responseText);
                        sErrorMessage = oResponse.error.message.value || sErrorMessage;
                    } catch (e) {
                        sErrorMessage = oError.message || sErrorMessage;
                    }
                }

                MessageBox.error(sErrorMessage);
            }
        },

        _createParent: function (oParentData) {
            return new Promise(function (resolve, reject) {
                var oODataModel = this.getOwnerComponent().getModel();

                var oParentPayload = {
                    Name: oParentData.Name,
                    Relationship: oParentData.Relationship,
                    PhoneNumber: oParentData.PhoneNumber,
                    Email: oParentData.Email
                };

                oODataModel.create("/ParentsSet", oParentPayload, {
                    success: function (oResult) {
                        console.log("Parent created:", oResult);
                        resolve(oResult);
                    },
                    error: function (oError) {
                        console.error("Error creating parent:", oError);
                        reject(oError);
                    }
                });
            }.bind(this));
        },

        // Cancel Button
        onCancel: function () {
            var oView = this.getView();
            var oStudentModel = oView.getModel("studentModel");
            oStudentModel.setData({
                RollNumber: "",
                Name: "",
                Age: null,
                Email: "",
                PhoneNumber: "",
                EnrollmentDate: null,
                Status: "Active",
                Class_ID: "",

                Parents: [
                    {
                        Name: "",
                        Relationship: "Father",
                        PhoneNumber: "",
                        Email: ""
                    }
                ]
            });
        }

    });
});