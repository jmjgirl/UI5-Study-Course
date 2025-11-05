sap.ui.define(["sap/ui/core/ComponentContainer"], function(ComponentContainer) {

    // 컴포넌트 화면 달기
    "use strict";

    var oContainer = new ComponentContainer({
        id: "container",
        name: "com.training.project2",
        manifest: true,
        async: true,
        settings: {
            id: "com.training.project2"
        }
    });
    oContainer.placeAt("content");


    // View 생성하기
    // XMLView.create({
    //     id: "App",                                 // 뷰 아이디
    //     viewName: "com.training.project2.view.App" // 뷰 위치
    // }).then(function(oView) {
    //     oView.placeAt("content");
    // });


    // var oButton = new Button({
    //     text:"Press Me!!!"
    // });

    // oButton.placeAt("content");

});