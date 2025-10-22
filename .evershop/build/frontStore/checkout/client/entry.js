
      import React from 'react';
      import ReactDOM from 'react-dom';
      import { Area } from '@evershop/evershop/components/common';
      import {HydrateFrontStore} from '@evershop/evershop/components/common';
      
import e996902174dbe115c6a3f2d350359e088 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/all/SearchBox.js';
import e9db3c33808ce2923a4d06a608f7f343b from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/all/MiniCart.js';
import e0cb96633f00479ec559655aa4d2f4ec8 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/checkout/Checkout.js';
import e7583e1c0c6e56595ee520adb951f1b8c from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/checkout/PaymentStep.js';
import e4bfb717c24b7565528eb773c8c93d0cb from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/checkout/ShipmentStep.js';
import e3c2db769febf5fe1af5378879f958f4d from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/checkout/ShippingMethods.js';
import e54fc1eaa9ab80f376b616d8fd320491e from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/checkout/ShippingNote.js';
import e109de27f2381c12cc7c509fc673072e6 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/checkout/Summary.js';
import e5741d7be18e271e20ca70d9943fb660e from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/checkout/SummaryMobile.js';
import e8202bddd77637c9180f66a0f852a3fa9 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Breadcrumb.js';
import e91f650dd26eb996f8fee21bea5c52be4 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Footer.js';
import e4de1944d434630e89dcd8d564eace985 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/HeadTags.js';
import e2345a2dd3a9964532eee9a0d6730416d from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Layout.js';
import e5179953c51d9b2c1485279e1c554be31 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Logo.js';
import e111d2bc41f847adf8c8cb0c20dcdc40e from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Notification.js';
import e4c01832a9bcdbaab11a0aba2b09233d8 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/cod/pages/frontStore/checkout/CashOnDelivery.js';
import e4ae7db7843fcc756864e8c14653a3629 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/customer/pages/frontStore/all/UserIcon.js';
import e748fec7ba5bf0218cd79d5a960c0df9c from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/customer/pages/frontStore/checkout/CustomerInfoStep.js';
import e5e1cfceaf779d8d12ddce1fa017e4f14 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/paypal/pages/frontStore/checkout/Paypal.js';
import ed4af6f84c93ee1677852a43efd01cf3b from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/stripe/pages/frontStore/checkout/Stripe.js';
import e5fde35fe32e9116028f320abb953025f from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/extensions/sample/dist/pages/frontStore/all/FreeShippingMessage.js';
import collection_products from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/components/frontStore/widgets/CollectionProducts.js';
import text_block from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/components/frontStore/widgets/TextBlock.js';
import basic_menu from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/components/frontStore/widgets/BasicMenu.js';
Area.defaultProps.components = {
  'icon-wrapper': {
    e996902174dbe115c6a3f2d350359e088: {
      id: 'e996902174dbe115c6a3f2d350359e088',
      sortOrder: 5,
      component: { default: e996902174dbe115c6a3f2d350359e088 }
    },
    e9db3c33808ce2923a4d06a608f7f343b: {
      id: 'e9db3c33808ce2923a4d06a608f7f343b',
      sortOrder: 10,
      component: { default: e9db3c33808ce2923a4d06a608f7f343b }
    },
    e4ae7db7843fcc756864e8c14653a3629: {
      id: 'e4ae7db7843fcc756864e8c14653a3629',
      sortOrder: 30,
      component: { default: e4ae7db7843fcc756864e8c14653a3629 }
    }
  },
  content: {
    e0cb96633f00479ec559655aa4d2f4ec8: {
      id: 'e0cb96633f00479ec559655aa4d2f4ec8',
      sortOrder: 10,
      component: { default: e0cb96633f00479ec559655aa4d2f4ec8 }
    },
    e8202bddd77637c9180f66a0f852a3fa9: {
      id: 'e8202bddd77637c9180f66a0f852a3fa9',
      sortOrder: 0,
      component: { default: e8202bddd77637c9180f66a0f852a3fa9 }
    }
  },
  checkoutSteps: {
    e7583e1c0c6e56595ee520adb951f1b8c: {
      id: 'e7583e1c0c6e56595ee520adb951f1b8c',
      sortOrder: 20,
      component: { default: e7583e1c0c6e56595ee520adb951f1b8c }
    },
    e4bfb717c24b7565528eb773c8c93d0cb: {
      id: 'e4bfb717c24b7565528eb773c8c93d0cb',
      sortOrder: 15,
      component: { default: e4bfb717c24b7565528eb773c8c93d0cb }
    },
    e748fec7ba5bf0218cd79d5a960c0df9c: {
      id: 'e748fec7ba5bf0218cd79d5a960c0df9c',
      sortOrder: 10,
      component: { default: e748fec7ba5bf0218cd79d5a960c0df9c }
    }
  },
  checkoutShippingAddressForm: {
    e3c2db769febf5fe1af5378879f958f4d: {
      id: 'e3c2db769febf5fe1af5378879f958f4d',
      sortOrder: 60,
      component: { default: e3c2db769febf5fe1af5378879f958f4d }
    }
  },
  checkoutSummary: {
    e54fc1eaa9ab80f376b616d8fd320491e: {
      id: 'e54fc1eaa9ab80f376b616d8fd320491e',
      sortOrder: 50,
      component: { default: e54fc1eaa9ab80f376b616d8fd320491e }
    }
  },
  checkoutPageRight: {
    e109de27f2381c12cc7c509fc673072e6: {
      id: 'e109de27f2381c12cc7c509fc673072e6',
      sortOrder: 10,
      component: { default: e109de27f2381c12cc7c509fc673072e6 }
    }
  },
  beforePlaceOrderButton: {
    e5741d7be18e271e20ca70d9943fb660e: {
      id: 'e5741d7be18e271e20ca70d9943fb660e',
      sortOrder: 10,
      component: { default: e5741d7be18e271e20ca70d9943fb660e }
    }
  },
  footer: {
    e91f650dd26eb996f8fee21bea5c52be4: {
      id: 'e91f650dd26eb996f8fee21bea5c52be4',
      sortOrder: 10,
      component: { default: e91f650dd26eb996f8fee21bea5c52be4 }
    }
  },
  head: {
    e4de1944d434630e89dcd8d564eace985: {
      id: 'e4de1944d434630e89dcd8d564eace985',
      sortOrder: 5,
      component: { default: e4de1944d434630e89dcd8d564eace985 }
    }
  },
  body: {
    e2345a2dd3a9964532eee9a0d6730416d: {
      id: 'e2345a2dd3a9964532eee9a0d6730416d',
      sortOrder: 1,
      component: { default: e2345a2dd3a9964532eee9a0d6730416d }
    },
    e111d2bc41f847adf8c8cb0c20dcdc40e: {
      id: 'e111d2bc41f847adf8c8cb0c20dcdc40e',
      sortOrder: 10,
      component: { default: e111d2bc41f847adf8c8cb0c20dcdc40e }
    },
    e5fde35fe32e9116028f320abb953025f: {
      id: 'e5fde35fe32e9116028f320abb953025f',
      sortOrder: 0,
      component: { default: e5fde35fe32e9116028f320abb953025f }
    }
  },
  header: {
    e5179953c51d9b2c1485279e1c554be31: {
      id: 'e5179953c51d9b2c1485279e1c554be31',
      sortOrder: 10,
      component: { default: e5179953c51d9b2c1485279e1c554be31 }
    }
  },
  checkoutPaymentMethodcod: {
    e4c01832a9bcdbaab11a0aba2b09233d8: {
      id: 'e4c01832a9bcdbaab11a0aba2b09233d8',
      sortOrder: 10,
      component: { default: e4c01832a9bcdbaab11a0aba2b09233d8 }
    }
  },
  checkoutPaymentMethodpaypal: {
    e5e1cfceaf779d8d12ddce1fa017e4f14: {
      id: 'e5e1cfceaf779d8d12ddce1fa017e4f14',
      sortOrder: 10,
      component: { default: e5e1cfceaf779d8d12ddce1fa017e4f14 }
    }
  },
  checkoutPaymentMethodstripe: {
    ed4af6f84c93ee1677852a43efd01cf3b: {
      id: 'ed4af6f84c93ee1677852a43efd01cf3b',
      sortOrder: 10,
      component: { default: ed4af6f84c93ee1677852a43efd01cf3b }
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
        React.createElement(HydrateFrontStore, null),
        document.getElementById('app')
      );