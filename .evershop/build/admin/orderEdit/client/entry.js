
      import React from 'react';
      import ReactDOM from 'react-dom';
      import { Area } from '@evershop/evershop/components/common';
      import {HydrateAdmin} from '@evershop/evershop/components/common';
      
import e0b30bb26bf3f913e83434bdba3ac29c6 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/auth/pages/admin/all/AdminUser.js';
import ec5f17148af3a867a542b751785c5e46d from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/all/CatalogMenuGroup.js';
import e8720491b8aa955992b57f53a38c40b9d from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/all/NewProductQuickLink.js';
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
import eccb1e9a9394777c39ad2de33b6acc56d from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/cod/pages/admin/orderEdit/CaptureButton.js';
import e48e6c2cf5886a93656a5dd2ce1ffc251 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/customer/pages/admin/all/CustomerMenuGroup.js';
import e2d0d18f525f29f575c233b6a97a42b40 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/all/OmsMenuGroup.js';
import ec4d705d9487e001213b96172aaec005f from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/Activities.js';
import e77277bad0412f22193af79f551980662 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/AddTrackingButton.js';
import e1a0ea4a04421a87c27369d62f7777be7 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/CancelButton.js';
import ee6c70218e21e9f58bf1687a89b052b06 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/Customer.js';
import e0b5561f1c255c82e4ec8fb6d9fca6bfd from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/CustomerNotes.js';
import ee42974640deb9885e100bdd8cc403948 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/Items.js';
import e40d9106bff8fb019652f22db736f9748 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/Layout.js';
import e4cc3674036e4bda121a88e9707550170 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/MarkDeliveredButton.js';
import e755ec57ccaf7236af87650e17cfe4dfa from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/PageHeading.js';
import e4f02ba75a46dea20639361b899c07d64 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/Payment.js';
import e15177c70439ff8460c11c1d3da1e1ba7 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/ShipButton.js';
import eaa2c3c93f18008c31433a4f964fab79e from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/Status.js';
import ec11877b4d7f19c9f0510e7d33f727bcd from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/TrackingButton.js';
import eea2ec2e79ac7a7593fc4bfe53d081722 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/paypal/pages/admin/orderEdit/PaypalCaptureButton.js';
import eb1ae8bab55d3b04b88c6e343fc38feec from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/stripe/pages/admin/orderEdit/StripeRefundButton.js';
import e3f1db1390e7d09d43c26261fe33d0809 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/promotion/pages/admin/all/CouponMenuGroup.js';
import eee7f736bb6fdfe1da3cfa7bb6c25121c from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/promotion/pages/admin/all/NewCouponQuickLink.js';
import e75d2fd540988d65648198aa1d00a33a0 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/PaymentSettingMenu.js';
import e9e83d8cc89b7860b45c5fbe58a776dc8 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/SettingMenuGroup.js';
import e2d72bc7761d9448b1530a5497e6014f6 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/StoreSettingMenu.js';
import e70bfa6bf9323b394c1f8661abbea628b from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/stripe/pages/admin/orderEdit/StripeCaptureButton.js';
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
  orderPaymentActions: {
    eccb1e9a9394777c39ad2de33b6acc56d: {
      id: 'eccb1e9a9394777c39ad2de33b6acc56d',
      sortOrder: 10,
      component: { default: eccb1e9a9394777c39ad2de33b6acc56d }
    },
    eea2ec2e79ac7a7593fc4bfe53d081722: {
      id: 'eea2ec2e79ac7a7593fc4bfe53d081722',
      sortOrder: 10,
      component: { default: eea2ec2e79ac7a7593fc4bfe53d081722 }
    },
    eb1ae8bab55d3b04b88c6e343fc38feec: {
      id: 'eb1ae8bab55d3b04b88c6e343fc38feec',
      sortOrder: 10,
      component: { default: eb1ae8bab55d3b04b88c6e343fc38feec }
    },
    e70bfa6bf9323b394c1f8661abbea628b: {
      id: 'e70bfa6bf9323b394c1f8661abbea628b',
      sortOrder: 10,
      component: { default: e70bfa6bf9323b394c1f8661abbea628b }
    }
  },
  leftSide: {
    ec4d705d9487e001213b96172aaec005f: {
      id: 'ec4d705d9487e001213b96172aaec005f',
      sortOrder: 30,
      component: { default: ec4d705d9487e001213b96172aaec005f }
    },
    ee42974640deb9885e100bdd8cc403948: {
      id: 'ee42974640deb9885e100bdd8cc403948',
      sortOrder: 10,
      component: { default: ee42974640deb9885e100bdd8cc403948 }
    },
    e4f02ba75a46dea20639361b899c07d64: {
      id: 'e4f02ba75a46dea20639361b899c07d64',
      sortOrder: 20,
      component: { default: e4f02ba75a46dea20639361b899c07d64 }
    }
  },
  order_actions: {
    e77277bad0412f22193af79f551980662: {
      id: 'e77277bad0412f22193af79f551980662',
      sortOrder: 5,
      component: { default: e77277bad0412f22193af79f551980662 }
    },
    e4cc3674036e4bda121a88e9707550170: {
      id: 'e4cc3674036e4bda121a88e9707550170',
      sortOrder: 10,
      component: { default: e4cc3674036e4bda121a88e9707550170 }
    },
    e15177c70439ff8460c11c1d3da1e1ba7: {
      id: 'e15177c70439ff8460c11c1d3da1e1ba7',
      sortOrder: 10,
      component: { default: e15177c70439ff8460c11c1d3da1e1ba7 }
    },
    ec11877b4d7f19c9f0510e7d33f727bcd: {
      id: 'ec11877b4d7f19c9f0510e7d33f727bcd',
      sortOrder: 15,
      component: { default: ec11877b4d7f19c9f0510e7d33f727bcd }
    }
  },
  pageHeadingRight: {
    e1a0ea4a04421a87c27369d62f7777be7: {
      id: 'e1a0ea4a04421a87c27369d62f7777be7',
      sortOrder: 35,
      component: { default: e1a0ea4a04421a87c27369d62f7777be7 }
    }
  },
  rightSide: {
    ee6c70218e21e9f58bf1687a89b052b06: {
      id: 'ee6c70218e21e9f58bf1687a89b052b06',
      sortOrder: 15,
      component: { default: ee6c70218e21e9f58bf1687a89b052b06 }
    },
    e0b5561f1c255c82e4ec8fb6d9fca6bfd: {
      id: 'e0b5561f1c255c82e4ec8fb6d9fca6bfd',
      sortOrder: 10,
      component: { default: e0b5561f1c255c82e4ec8fb6d9fca6bfd }
    }
  },
  content: {
    e40d9106bff8fb019652f22db736f9748: {
      id: 'e40d9106bff8fb019652f22db736f9748',
      sortOrder: 10,
      component: { default: e40d9106bff8fb019652f22db736f9748 }
    },
    e755ec57ccaf7236af87650e17cfe4dfa: {
      id: 'e755ec57ccaf7236af87650e17cfe4dfa',
      sortOrder: 5,
      component: { default: e755ec57ccaf7236af87650e17cfe4dfa }
    },
    e653638fc5c18afc05136f2ef02ab8bcc: {
      id: 'e653638fc5c18afc05136f2ef02ab8bcc',
      sortOrder: 0,
      component: { default: e653638fc5c18afc05136f2ef02ab8bcc }
    }
  },
  pageHeadingLeft: {
    eaa2c3c93f18008c31433a4f964fab79e: {
      id: 'eaa2c3c93f18008c31433a4f964fab79e',
      sortOrder: 200,
      component: { default: eaa2c3c93f18008c31433a4f964fab79e }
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