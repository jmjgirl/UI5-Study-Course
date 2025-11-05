sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageBox",
  "sap/m/MessageToast",
  "sap/ui/model/json/JSONModel",
  "sap/ui/model/Sorter",
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator"
], (BaseController, msgBox, MessageToast, JSONModel, Sorter, Filter, FilterOperator) => {
  "use strict";

  return BaseController.extend("com.training.project2.controller.App", {
      onInit() {
        // 해당 뷰의 Density 결정
        var sClass = this.getOwnerComponent().getContentDensityClass();
        this.getView().addStyleClass(sClass);

        // Model 생성
        var oModel = new JSONModel();
        this.getView().setModel(oModel, "emp"); // 해당 뷰가 해당 모델을 참조하게 끔 설정

        oModel.setData({
          "title":"부장",
          "name":"홍길동",
          "mobile":"010-1234-5678",
          "email":"sap@naver.com"
        });
      },

      onClose: function() {
        this.byId("dialog").close();
      },

      // oEvent에는 선택된 라인의 뭔가가 들어옴
      onSelectedEmp: function(oEvent) {
        // (1) 선택된 라인의 사원정보를 읽는다. 
        // manifest.json에 모델 별칭을 줬기때문에 peer를 넣어줘야함
        var oBindingContext = oEvent.getParameter("listItem").getBindingContext();
        // (2) 선택된 사원을 하단의 평가 점수 리스트에 설정한다.
        var oGradeTable = this.byId("tblGrade");
        oGradeTable.setBindingContext(oBindingContext);
      },

      onSortEmployees() {
            var oTable = this.byId("tblEmployee");
            var oBinding = oTable.getBinding("items");
            var oSorter = new Sorter("name", false); // false for ascending order
            oBinding.sort(oSorter);
      },

        onFilterByTitle() {
            var sQuery = this.byId("filterInput").getValue();
            var oTable = this.byId("tblEmployee");
            var oBinding = oTable.getBinding("items");
            var aFilters = [];

            if (sQuery) {
                aFilters.push(new Filter("title", FilterOperator.Contains, sQuery));
            }

            oBinding.filter(aFilters);
        },

      onCreateEmployee(oEvent) {
        // 팝업창 띄우기 1) 로딩은 단 한번만
        // --> 2) 팝업
        if(!this.pDialog) {
          this.pDialog = this.loadFragment({
            name : "com.training.project2.view.Dialog"
          });
        }
        this.pDialog.then(function(oPopup){
          oPopup.open();
        });

        MessageToast.show("Button is clicked!!");
        // msgBox.show("Button is clicked!", {
        //   title: "Information"
        // });

        // SAP Backend Odata 서비스 호출
        this.byId("app").to(this.createId("two"));

        // alert("click...."); <--- MessageBox
      }
  });
});