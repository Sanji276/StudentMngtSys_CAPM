sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (BaseController, JSONModel, MessageToast) {
    "use strict";

  return BaseController.extend("studentscapmui.controller.App", {
      onInit() {
      },

      onToggleMenu() {
          const oSideNav = this.byId("sideNavigation");
          oSideNav.setExpanded(!oSideNav.getExpanded());
      },

      onDashboardPress() {
          this.byId("sideNavigation").setSelectedKey("dashboard");
          this.getOwnerComponent().getRouter().navTo("RouteDashboardView");
      },
      onStudentListPress() {
          this.byId("sideNavigation").setSelectedKey("studentList");
          this.getOwnerComponent().getRouter().navTo("RouteStudentListView");
      },
      onStudentCreatePress() {
          this.byId("sideNavigation").setSelectedKey("addStudent");
          this.getOwnerComponent().getRouter().navTo("RouteStudentCreateView");
      }
  });
});