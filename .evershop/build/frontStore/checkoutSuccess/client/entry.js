
      import React from 'react';
      import ReactDOM from 'react-dom';
      import { Area } from '@evershop/evershop/components/common';
      import {HydrateFrontStore} from '@evershop/evershop/components/common';
      
import e996902174dbe115c6a3f2d350359e088 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/all/SearchBox.js';
import e9db3c33808ce2923a4d06a608f7f343b from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/all/MiniCart.js';
import ed92760edf87dc0e395589325b11ba744 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/checkoutSuccess/CheckoutSuccess.js';
import eb0076bd9043abceb29e7172b93d3c6dc from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/checkoutSuccess/CustomerInfo.js';
import ef9b971069d1d8275ac77693ac17d634e from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/checkoutSuccess/ShippingNote.js';
import ed383d118048b4b6b2e3f16dcc83b74fe from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/checkoutSuccess/Summary.js';
import e8202bddd77637c9180f66a0f852a3fa9 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Breadcrumb.js';
import e91f650dd26eb996f8fee21bea5c52be4 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Footer.js';
import e4de1944d434630e89dcd8d564eace985 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/HeadTags.js';
import e2345a2dd3a9964532eee9a0d6730416d from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Layout.js';
import e5179953c51d9b2c1485279e1c554be31 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Logo.js';
import e111d2bc41f847adf8c8cb0c20dcdc40e from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Notification.js';
import e4ae7db7843fcc756864e8c14653a3629 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/customer/pages/frontStore/all/UserIcon.js';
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
    ed92760edf87dc0e395589325b11ba744: {
      id: 'ed92760edf87dc0e395589325b11ba744',
      sortOrder: 10,
      component: { default: ed92760edf87dc0e395589325b11ba744 }
    },
    e8202bddd77637c9180f66a0f852a3fa9: {
      id: 'e8202bddd77637c9180f66a0f852a3fa9',
      sortOrder: 0,
      component: { default: e8202bddd77637c9180f66a0f852a3fa9 }
    }
  },
  checkoutSuccessPageLeft: {
    eb0076bd9043abceb29e7172b93d3c6dc: {
      id: 'eb0076bd9043abceb29e7172b93d3c6dc',
      sortOrder: 10,
      component: { default: eb0076bd9043abceb29e7172b93d3c6dc }
    }
  },
  checkoutSuccessSummary: {
    ef9b971069d1d8275ac77693ac17d634e: {
      id: 'ef9b971069d1d8275ac77693ac17d634e',
      sortOrder: 50,
      component: { default: ef9b971069d1d8275ac77693ac17d634e }
    }
  },
  checkoutSuccessPageRight: {
    ed383d118048b4b6b2e3f16dcc83b74fe: {
      id: 'ed383d118048b4b6b2e3f16dcc83b74fe',
      sortOrder: 10,
      component: { default: ed383d118048b4b6b2e3f16dcc83b74fe }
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