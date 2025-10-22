
      import React from 'react';
      import ReactDOM from 'react-dom';
      import { Area } from '@evershop/evershop/components/common';
      import {HydrateAdmin} from '@evershop/evershop/components/common';
      
import e0b30bb26bf3f913e83434bdba3ac29c6 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/auth/pages/admin/all/AdminUser.js';
import ec5f17148af3a867a542b751785c5e46d from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/all/CatalogMenuGroup.js';
import e8720491b8aa955992b57f53a38c40b9d from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/all/NewProductQuickLink.js';
import e339af64da004383ce97bcef568fcd8bb from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit/Collection.js';
import e138f8abe472b00fb2e19870b202c7ad5 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit/ProductEditForm.js';
import e2959b6e8bc4d2b0aa2b6a09ccd6de95f from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit/VariantGroup.js';
import e3ec10b84dc68317b10b1628a43cde023 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit+productNew/Attributes.js';
import e02b304cea6a73b9d05050ecc077db070 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit+productNew/FormContent.js';
import e408f088d8b38e73ae651e2a1cc7d8c5b from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit+productNew/General.js';
import e7624108490f73d5d4e66654d7a3621ac from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit+productNew/Inventory.js';
import e21db398548d70498aa6298e16e4be015 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit+productNew/Media.js';
import ed8dffb199195115851bfd75cfe2f36b7 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit+productNew/PageHeading.js';
import ec28f0eecebd2c77802a02359f59642b2 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit+productNew/Seo.js';
import e3d4e6837cc3f64385fdd4b5d085af213 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit+productNew/Status.js';
import ecce8646b6d3db697a39a321e74498237 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/checkout/pages/admin/all/ShippingSettingMenu.js';
import efd91f5d5c4a319fb2e60f5f5551ac87d from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/CmsMenuGroup.js';
import e5a149d1d67e34f80572bece4ae290c19 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/CopyRight.js';
import e960202c44bf49179bcd67128042ca601 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Layout.js';
import ea12ff3a75a2b1138e37b229ff424d3c5 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Logo.js';
import eda935d13f33a432ffaa977835d82a84f from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Meta.js';
import eb2e6688fc81fc4861d51a2f88a0838c6 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Navigation.js';
import e1d0ef5362a4c4e7543563077587b028f from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Notification.js';
import eb8c6f1a8d11d19689d9f9281c15df149 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/QuickLinks.js';
import e75408011687924f6fc8e4a31936d12b1 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/SearchBox.js';
import e3d3347e0bd9f35ce3665a2cee9e13355 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Version.js';
import e48e6c2cf5886a93656a5dd2ce1ffc251 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/customer/pages/admin/all/CustomerMenuGroup.js';
import e2d0d18f525f29f575c233b6a97a42b40 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/all/OmsMenuGroup.js';
import e3f1db1390e7d09d43c26261fe33d0809 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/promotion/pages/admin/all/CouponMenuGroup.js';
import eee7f736bb6fdfe1da3cfa7bb6c25121c from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/promotion/pages/admin/all/NewCouponQuickLink.js';
import e75d2fd540988d65648198aa1d00a33a0 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/PaymentSettingMenu.js';
import e9e83d8cc89b7860b45c5fbe58a776dc8 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/SettingMenuGroup.js';
import e2d72bc7761d9448b1530a5497e6014f6 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/StoreSettingMenu.js';
import e6d4e884e9af8c8fec6fb898dc6c888e6 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/tax/pages/admin/all/TaxSettingMenu.js';
import e653638fc5c18afc05136f2ef02ab8bcc from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/extensions/sample/dist/pages/admin/all/Hello.js';
import collection_products from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/components/admin/widgets/CollectionProductsSetting.js';
import text_block from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/components/admin/widgets/TextBlockSetting.js';
import basic_menu from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/components/admin/widgets/BasicMenuSetting.js';
Area.defaultProps.components = {
  header: {
    e0b30bb26bf3f913e83434bdba3ac29c6: {
      id: 'e0b30bb26bf3f913e83434bdba3ac29c6',
      sortOrder: 50,
      component: { default: e0b30bb26bf3f913e83434bdba3ac29c6 }
    },
    ea12ff3a75a2b1138e37b229ff424d3c5: {
      id: 'ea12ff3a75a2b1138e37b229ff424d3c5',
      sortOrder: 10,
      component: { default: ea12ff3a75a2b1138e37b229ff424d3c5 }
    },
    e75408011687924f6fc8e4a31936d12b1: {
      id: 'e75408011687924f6fc8e4a31936d12b1',
      sortOrder: 20,
      component: { default: e75408011687924f6fc8e4a31936d12b1 }
    }
  },
  adminMenu: {
    ec5f17148af3a867a542b751785c5e46d: {
      id: 'ec5f17148af3a867a542b751785c5e46d',
      sortOrder: 20,
      component: { default: ec5f17148af3a867a542b751785c5e46d }
    },
    efd91f5d5c4a319fb2e60f5f5551ac87d: {
      id: 'efd91f5d5c4a319fb2e60f5f5551ac87d',
      sortOrder: 60,
      component: { default: efd91f5d5c4a319fb2e60f5f5551ac87d }
    },
    eb8c6f1a8d11d19689d9f9281c15df149: {
      id: 'eb8c6f1a8d11d19689d9f9281c15df149',
      sortOrder: 10,
      component: { default: eb8c6f1a8d11d19689d9f9281c15df149 }
    },
    e48e6c2cf5886a93656a5dd2ce1ffc251: {
      id: 'e48e6c2cf5886a93656a5dd2ce1ffc251',
      sortOrder: 40,
      component: { default: e48e6c2cf5886a93656a5dd2ce1ffc251 }
    },
    e2d0d18f525f29f575c233b6a97a42b40: {
      id: 'e2d0d18f525f29f575c233b6a97a42b40',
      sortOrder: 30,
      component: { default: e2d0d18f525f29f575c233b6a97a42b40 }
    },
    e3f1db1390e7d09d43c26261fe33d0809: {
      id: 'e3f1db1390e7d09d43c26261fe33d0809',
      sortOrder: 50,
      component: { default: e3f1db1390e7d09d43c26261fe33d0809 }
    },
    e9e83d8cc89b7860b45c5fbe58a776dc8: {
      id: 'e9e83d8cc89b7860b45c5fbe58a776dc8',
      sortOrder: 500,
      component: { default: e9e83d8cc89b7860b45c5fbe58a776dc8 }
    }
  },
  quickLinks: {
    e8720491b8aa955992b57f53a38c40b9d: {
      id: 'e8720491b8aa955992b57f53a38c40b9d',
      sortOrder: 20,
      component: { default: e8720491b8aa955992b57f53a38c40b9d }
    },
    eee7f736bb6fdfe1da3cfa7bb6c25121c: {
      id: 'eee7f736bb6fdfe1da3cfa7bb6c25121c',
      sortOrder: 30,
      component: { default: eee7f736bb6fdfe1da3cfa7bb6c25121c }
    }
  },
  rightSide: {
    e339af64da004383ce97bcef568fcd8bb: {
      id: 'e339af64da004383ce97bcef568fcd8bb',
      sortOrder: 15,
      component: { default: e339af64da004383ce97bcef568fcd8bb }
    },
    e3ec10b84dc68317b10b1628a43cde023: {
      id: 'e3ec10b84dc68317b10b1628a43cde023',
      sortOrder: 30,
      component: { default: e3ec10b84dc68317b10b1628a43cde023 }
    },
    e7624108490f73d5d4e66654d7a3621ac: {
      id: 'e7624108490f73d5d4e66654d7a3621ac',
      sortOrder: 15,
      component: { default: e7624108490f73d5d4e66654d7a3621ac }
    },
    e3d4e6837cc3f64385fdd4b5d085af213: {
      id: 'e3d4e6837cc3f64385fdd4b5d085af213',
      sortOrder: 10,
      component: { default: e3d4e6837cc3f64385fdd4b5d085af213 }
    }
  },
  content: {
    e138f8abe472b00fb2e19870b202c7ad5: {
      id: 'e138f8abe472b00fb2e19870b202c7ad5',
      sortOrder: 10,
      component: { default: e138f8abe472b00fb2e19870b202c7ad5 }
    },
    ed8dffb199195115851bfd75cfe2f36b7: {
      id: 'ed8dffb199195115851bfd75cfe2f36b7',
      sortOrder: 5,
      component: { default: ed8dffb199195115851bfd75cfe2f36b7 }
    },
    e653638fc5c18afc05136f2ef02ab8bcc: {
      id: 'e653638fc5c18afc05136f2ef02ab8bcc',
      sortOrder: 0,
      component: { default: e653638fc5c18afc05136f2ef02ab8bcc }
    }
  },
  leftSide: {
    e2959b6e8bc4d2b0aa2b6a09ccd6de95f: {
      id: 'e2959b6e8bc4d2b0aa2b6a09ccd6de95f',
      sortOrder: 70,
      component: { default: e2959b6e8bc4d2b0aa2b6a09ccd6de95f }
    },
    e408f088d8b38e73ae651e2a1cc7d8c5b: {
      id: 'e408f088d8b38e73ae651e2a1cc7d8c5b',
      sortOrder: 10,
      component: { default: e408f088d8b38e73ae651e2a1cc7d8c5b }
    },
    e21db398548d70498aa6298e16e4be015: {
      id: 'e21db398548d70498aa6298e16e4be015',
      sortOrder: 15,
      component: { default: e21db398548d70498aa6298e16e4be015 }
    },
    ec28f0eecebd2c77802a02359f59642b2: {
      id: 'ec28f0eecebd2c77802a02359f59642b2',
      sortOrder: 60,
      component: { default: ec28f0eecebd2c77802a02359f59642b2 }
    }
  },
  productForm: {
    e02b304cea6a73b9d05050ecc077db070: {
      id: 'e02b304cea6a73b9d05050ecc077db070',
      sortOrder: 10,
      component: { default: e02b304cea6a73b9d05050ecc077db070 }
    }
  },
  settingPageMenu: {
    ecce8646b6d3db697a39a321e74498237: {
      id: 'ecce8646b6d3db697a39a321e74498237',
      sortOrder: 15,
      component: { default: ecce8646b6d3db697a39a321e74498237 }
    },
    e75d2fd540988d65648198aa1d00a33a0: {
      id: 'e75d2fd540988d65648198aa1d00a33a0',
      sortOrder: 10,
      component: { default: e75d2fd540988d65648198aa1d00a33a0 }
    },
    e2d72bc7761d9448b1530a5497e6014f6: {
      id: 'e2d72bc7761d9448b1530a5497e6014f6',
      sortOrder: 5,
      component: { default: e2d72bc7761d9448b1530a5497e6014f6 }
    },
    e6d4e884e9af8c8fec6fb898dc6c888e6: {
      id: 'e6d4e884e9af8c8fec6fb898dc6c888e6',
      sortOrder: 20,
      component: { default: e6d4e884e9af8c8fec6fb898dc6c888e6 }
    }
  },
  footerLeft: {
    e5a149d1d67e34f80572bece4ae290c19: {
      id: 'e5a149d1d67e34f80572bece4ae290c19',
      sortOrder: 10,
      component: { default: e5a149d1d67e34f80572bece4ae290c19 }
    },
    e3d3347e0bd9f35ce3665a2cee9e13355: {
      id: 'e3d3347e0bd9f35ce3665a2cee9e13355',
      sortOrder: 20,
      component: { default: e3d3347e0bd9f35ce3665a2cee9e13355 }
    }
  },
  body: {
    e960202c44bf49179bcd67128042ca601: {
      id: 'e960202c44bf49179bcd67128042ca601',
      sortOrder: 10,
      component: { default: e960202c44bf49179bcd67128042ca601 }
    },
    e1d0ef5362a4c4e7543563077587b028f: {
      id: 'e1d0ef5362a4c4e7543563077587b028f',
      sortOrder: 10,
      component: { default: e1d0ef5362a4c4e7543563077587b028f }
    }
  },
  head: {
    eda935d13f33a432ffaa977835d82a84f: {
      id: 'eda935d13f33a432ffaa977835d82a84f',
      sortOrder: 5,
      component: { default: eda935d13f33a432ffaa977835d82a84f }
    }
  },
  adminNavigation: {
    eb2e6688fc81fc4861d51a2f88a0838c6: {
      id: 'eb2e6688fc81fc4861d51a2f88a0838c6',
      sortOrder: 10,
      component: { default: eb2e6688fc81fc4861d51a2f88a0838c6 }
    }
  },
  '*': {
    collection_products: {
      id: 'collection_products',
      sortOrder: 0,
      component: { default: collection_products }
    },
    text_block: {
      id: 'text_block',
      sortOrder: 0,
      component: { default: text_block }
    },
    basic_menu: {
      id: 'basic_menu',
      sortOrder: 0,
      component: { default: basic_menu }
    }
  }
} 
ReactDOM.hydrate(
        React.createElement(HydrateAdmin, null),
        document.getElementById('app')
      );