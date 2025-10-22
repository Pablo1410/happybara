
      import React from 'react';
      import ReactDOM from 'react-dom';
      import { Area } from '@evershop/evershop/components/common';
      import {HydrateFrontStore} from '@evershop/evershop/components/common';
      
import e996902174dbe115c6a3f2d350359e088 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/all/SearchBox.js';
import ebff5c5753bc3a106e54e77db25124995 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/categoryView/CategoryView.js';
import e51bab04af5f4e45b133deb556b814c26 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/categoryView/Filter.js';
import e092cd2ef2993ebd541f2b9840a7d7443 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/categoryView/General.js';
import ee8e6072756d2dd4285841d69a19343dc from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/categoryView/Pagination.js';
import e82628a12cdafd56374f130c41c24185f from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/categoryView/Products.js';
import e7fade8abf653d814de4b1886e05a07e0 from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/categoryView/Sorting.js';
import e9db3c33808ce2923a4d06a608f7f343b from 'file:///C:/Users/j_pab/Documents/evershop/my-evershop-app/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/all/MiniCart.js';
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
    ebff5c5753bc3a106e54e77db25124995: {
      id: 'ebff5c5753bc3a106e54e77db25124995',
      sortOrder: 10,
      component: { default: ebff5c5753bc3a106e54e77db25124995 }
    },
    e092cd2ef2993ebd541f2b9840a7d7443: {
      id: 'e092cd2ef2993ebd541f2b9840a7d7443',
      sortOrder: 5,
      component: { default: e092cd2ef2993ebd541f2b9840a7d7443 }
    },
    e8202bddd77637c9180f66a0f852a3fa9: {
      id: 'e8202bddd77637c9180f66a0f852a3fa9',
      sortOrder: 0,
      component: { default: e8202bddd77637c9180f66a0f852a3fa9 }
    }
  },
  leftColumn: {
    e51bab04af5f4e45b133deb556b814c26: {
      id: 'e51bab04af5f4e45b133deb556b814c26',
      sortOrder: 1,
      component: { default: e51bab04af5f4e45b133deb556b814c26 }
    }
  },
  rightColumn: {
    ee8e6072756d2dd4285841d69a19343dc: {
      id: 'ee8e6072756d2dd4285841d69a19343dc',
      sortOrder: 30,
      component: { default: ee8e6072756d2dd4285841d69a19343dc }
    },
    e82628a12cdafd56374f130c41c24185f: {
      id: 'e82628a12cdafd56374f130c41c24185f',
      sortOrder: 25,
      component: { default: e82628a12cdafd56374f130c41c24185f }
    },
    e7fade8abf653d814de4b1886e05a07e0: {
      id: 'e7fade8abf653d814de4b1886e05a07e0',
      sortOrder: 15,
      component: { default: e7fade8abf653d814de4b1886e05a07e0 }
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