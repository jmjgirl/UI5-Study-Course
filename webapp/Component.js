sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/Device"
], (UIComponent, Device) => {
    "use strict";

    return UIComponent.extend("com.training.project2.Component", {
        metadata: {
            manifest: "json"
        },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

        },

        // density 결정
        getContentDensityClass: function() {
            if(Device.support.touch) {
                this._sContentDensityClass = "sapUiSizeCozy";
            }else{
                this._sContentDensityClass = "sapUiSizeCompact";
            }

            return this._sContentDensityClass;
        }
    });
});