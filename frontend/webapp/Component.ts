// // frontend/webapp/Component.ts
// import UIComponent from "sap/ui/core/UIComponent";
// import JSONModel from "sap/ui/model/json/JSONModel";

// export default class Component extends UIComponent {
//   public static metadata = {
//     manifest: "json",
//   };

//   init(): void {
//     super.init();

//     // Kitap listesi modeli
//     const model = new JSONModel({ books: [], busy: false, filters: { search: "", dateFrom: "", dateTo: "" } });
//     this.setModel(model, "vm");

//     // İlk yükleme
//     this.loadBooks();
//   }

//   async loadBooks(): Promise<void> {
//     const m = this.getModel("vm") as JSONModel;
//     const { search, dateFrom, dateTo } = m.getProperty("/filters");
//     const qs = new URLSearchParams();
//     if (search) qs.set("search", search);
//     if (dateFrom) qs.set("date_from", dateFrom);
//     if (dateTo) qs.set("date_to", dateTo);

//     m.setProperty("/busy", true);
//     try {
//       const res = await fetch(`/api/books?${qs.toString()}`);
//       const data = await res.json();
//       m.setProperty("/books", data);
//     } finally {
//       m.setProperty("/busy", false);
//     }
//   }
// }

// ikinci deneme 


// import UIComponent from "sap/ui/core/UIComponent";
// import JSONModel from "sap/ui/model/json/JSONModel";

// export default class Component extends UIComponent {
//   public static metadata = {
//     manifest: "json"
//   };

//   init(): void {
//     super.init();

//     // Uygulama view model
//     const vm = new JSONModel({
//       busy: false,
//       filters: { search: "", dateFrom: "", dateTo: "" },
//       books: []
//     });
//     this.setModel(vm, "vm");
//   }
// }


/* eslint-disable @typescript-eslint/no-explicit-any */
/* global sap */

/**
 * NOTE:
 *  - Hiç import yok; global `sap` kullanılıyor.
 *  - UI5 loader için sap.ui.define ile modül tanımlıyoruz.
 *  - TS’in global türleri için build’te uyarı alırsanız geçici olarak `declare const sap: any;` ekleyebilirsiniz.
 */

declare const sap: any;
sap.ui.define([], function () {
  class Component extends (sap.ui.core.UIComponent as any) {
    // UI5 metadata (manifest tabanlı)
    static metadata = {
      manifest: "json",
    };

    init(): void {
      // ebeveyn init
      (sap.ui.core.UIComponent as any).prototype.init.apply(this, arguments as unknown as any[]);
      // router
      const router = (this as any).getRouter();
      if (router) {
        router.initialize();
      }
    }

    /**
     * (Opsiyonel) i18n, device model vb. kurulumlar burada yapılabilir.
     */
  }

  return Component;
});
