// // frontend/webapp/controller/Main.controller.ts
// import Controller from "sap/ui/core/mvc/Controller";
// import JSONModel from "sap/ui/model/json/JSONModel";
// import Fragment from "sap/ui/core/Fragment";
// import ListBase from "sap/m/ListBase";
// import MessageToast from "sap/m/MessageToast";

// export default class Main extends Controller {
//   private _dialog: any;

//   onInit(): void {}

//   getVM(): JSONModel {
//     return this.getOwnerComponent().getModel("vm") as JSONModel;
//   }

//   getTable(): ListBase {
//     return this.byId("tbl") as any;
//   }

//   async refresh(): Promise<void> {
//     // Component içindeki loadBooks'u çağır
//     (this.getOwnerComponent() as any).loadBooks();
//   }

//   onLiveSearch(oEvent: any): void {
//     const q = oEvent.getSource().getValue();
//     this.getVM().setProperty("/filters/search", q);
//   }
//   onSearch(): void { this.refresh(); }

//   onDateChange(oEvent: any): void {
//     const dr = oEvent.getSource();
//     const [from, to] = dr.getDateValue() && dr.getSecondDateValue()
//       ? [dr.getDateValue(), dr.getSecondDateValue()]
//       : [null, null];
//     const fmt = (d: Date | null) =>
//       d ? d.toISOString().slice(0,10) : "";
//     this.getVM().setProperty("/filters/dateFrom", fmt(from));
//     this.getVM().setProperty("/filters/dateTo", fmt(to));
//     this.refresh();
//   }

//   async onCreate(): Promise<void> {
//     const vm = this.getVM();
//     vm.setProperty("/editMode", false);
//     vm.setProperty("/form", { title: "", author: "", created_by: "user" });
//     await this.openDialog();
//   }

//   async onEdit(): Promise<void> {
//     const sel = (this.getTable() as any).getSelectedItem();
//     if (!sel) { MessageToast.show("Bitte wählen Sie ein Buch."); return; }
//     const ctx = sel.getBindingContext("vm");
//     const obj = ctx.getObject();
//     const vm = this.getVM();
//     vm.setProperty("/editMode", true);
//     vm.setProperty("/form", { id: obj.id, title: obj.title, author: obj.author, created_by: obj.created_by });
//     await this.openDialog();
//   }

//   async onDelete(): Promise<void> {
//     const sel = (this.getTable() as any).getSelectedItem();
//     if (!sel) { MessageToast.show("Bitte wählen Sie ein Buch."); return; }
//     const id = sel.getBindingContext("vm").getObject().id;
//     const res = await fetch(`/api/books/${id}`, { method: "DELETE" });
//     if (res.ok) {
//       MessageToast.show("Gelöscht.");
//       this.refresh();
//     } else {
//       MessageToast.show("Löschen fehlgeschlagen.");
//     }
//   }

//   async openDialog(): Promise<void> {
//     if (!this._dialog) {
//       this._dialog = await Fragment.load({
//         name: "books.ui5.fragment.BookDialog",
//         controller: this
//       });
//       (this.getView() as any).addDependent(this._dialog);
//     }
//     this._dialog.setModel(this.getVM(), "vm");
//     this._dialog.open();
//   }

//   onCancelDialog(): void {
//     this._dialog.close();
//   }

//   async onSaveDialog(): Promise<void> {
//     const vm = this.getVM();
//     const data = vm.getProperty("/form");
//     const edit = vm.getProperty("/editMode");

//     const method = edit ? "PUT" : "POST";
//     const url = edit ? `/api/books/${data.id}` : `/api/books`;

//     const res = await fetch(url, {
//       method,
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ title: data.title, author: data.author, created_by: data.created_by })
//     });
//     if (res.ok) {
//       MessageToast.show("Gespeichert.");
//       this._dialog.close();
//       this.refresh();
//     } else {
//       const t = await res.text();
//       MessageToast.show("Fehler: " + t);
//     }
//   }
// }
// import Controller from "sap/ui/core/mvc/Controller";
// import JSONModel from "sap/ui/model/json/JSONModel";
// import MessageToast from "sap/m/MessageToast";

// export default class Main extends Controller {
//   onInit(): void {
//     this.loadBooks();
//   }

//   async loadBooks(): Promise<void> {
//     const m = this.getView()?.getModel("vm") as JSONModel;
//     m.setProperty("/busy", true);
//     try {
//       const qs = new URLSearchParams();
//       const { search } = m.getProperty("/filters");
//       if (search) qs.set("search", search);

//       const res = await fetch(`/api/books?${qs.toString()}`);
//       const data = await res.json();
//       m.setProperty("/books", data);
//     } catch (e) {
//       MessageToast.show("Veri alınırken hata oluştu");
//       // console.error(e);
//     } finally {
//       m.setProperty("/busy", false);
//     }
//   }

//   onSearch(e: any): void {
//     const m = this.getView()?.getModel("vm") as JSONModel;
//     m.setProperty("/filters/search", e.getParameter("newValue") || "");
//     this.loadBooks();
//   }

//   onRefresh(): void {
//     this.loadBooks();
//   }
// }


/* eslint-disable @typescript-eslint/no-explicit-any */
/* global sap */

sap.ui.define([], function () {
  class MainController extends (sap.ui.core.mvc.Controller as any) {
    onInit(): void {
      // Örnek: rota eşlemesi
      const router = (this.getOwnerComponent() as any).getRouter?.();
      router?.getRoute("Main")?.attachPatternMatched(this._onRouteMatched, this);
    }

    _onRouteMatched(): void {
      // sayfa ilk açıldığında yapılacak işler
      // örn. bir modele veri basmak
      const view = this.getView();
      const oModel = new sap.ui.model.json.JSONModel({
        welcome: "Merhaba OpenUI5!",
        now: new Date().toISOString(),
      });
      view.setModel(oModel, "vm");
    }

    // Örnek buton olayı
    onPressHello(): void {
      const bundle = this.getView().getModel("i18n")?.getResourceBundle?.();
      const text = bundle?.getText?.("hello") || "Hello from OpenUI5";
      sap.m.MessageToast.show(text);
    }
  }

  return MainController;
});
