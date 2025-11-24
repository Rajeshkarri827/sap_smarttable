sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("naruto.smarttable.controller.View1", {

        onBeforeRebindTable: function (oEvent) {
            const oParams = oEvent.getParameter("bindingParams");
            oParams.parameters.expand = "Category,Supplier";
        }

    });
});
