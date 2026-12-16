import { CartItem, MenuItem, OrderRecord, SupportTicket, UserProfile } from '../types/maju';

export const MAJU_LOGO_URL = '/images/maju-logo.png';
export const SARAH_AVATAR_URL = '/images/sarah-avatar.png';

export const MAP_ROUTE_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBemRDE3R6T7FD1Q5H63Rshbf2dXJYKYW6_i-mp8705mdHAGXavzma4OIgdTUS8270EzosekCQhyfPYZdKDlqnYxeJLAd9065GGnp_-iDs9f9qkRX1yj5Q38r2YpsL-yWItxFWPD_7jZC28lF2QZTLMDIQcWwgAqjfzM7FN0AVlWQzDTQyI1HBucr1rBwumTeZXUYRZsv5A6yQEQ1rhjBWrEppD-ejp9eItF-PToK8qPgq_dZcx1o1h';

export const COURIER_AVATAR_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCaXJCUJbPF5lnxJyUZwhsIKne5Kl5IZgjIRn_YZ70MM16IoSp0aPWWwDTMXGfkUODBNxOju6-wmR9_BKA2pvmNdCUteX1NMFtVcEtzx6Ld0UNC7HdE-aiM_n1rRvn2ay8czUykeDI__Ql2LlGtYpMdIup5cjsE5dfdZUBZVMPp7c_DrQeHEr00HJTHwHERrAHv1x-x7mJJrRIaun48Je3c5IhOiVVckqqD6CwtxMgdMr9pHXpL-uBn';

export const BARISTA_AVATAR_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD6S13fxYlx-3UM82MSYqlOYeE5CjLR-3FznAMx5ZGbjGY-DbPdy1rNEJMffU3O25CEYZ3-4QCtBdEQqLEk65Ve8uH62Q7y-IVMjCcC6nO8ZKWIv8hfynCjNfPNBqSnAHm8NicG4tBkVi3eQ6F19I_mmXSqIUyNUsu5PO5J5ykUnj2rZXREDhJ0qippSgwrcvH8nj6EHbD0Vu5VJB8QpvMKAUbMtpxXPSoI8VbSj59FBpo2kExXHWDl';

export const BARISTA_POUR_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuC0GuGX5mC_koHtbgxnFCidWOirkjoUT7TRaf7VM_3A13KBsM6AOf0MONHfeP4tg8ZyKav6tY2o3HfOQqKWZdT7osRCYnNeOfQsLUChwGLnCUlnlc8hW9rWXDWmRG-2wbEhjeXu4c0N7tNeM3VCKfNavefiWmIxdBxX2c0nM3IYLMjbyYaIetX-H5o1qSYt7jgJ8_IRu3qEvSZLqr-VOGl5mvJYCs-r0kMlYTnHyJFwDgOTfA8BwEp0';

export const SEASONAL_HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCSA4bKfJQ1fzc8aEJTT0BgAqdL3iobdaNjMrEt3px2tC270hSgKEqJl0HVy1YgULnHyJ-onWOeBxChR-xN-wrCgre_a9ZinUy8nvdfWNeWB9agG-XAvB-w4TvAj110GADK4OwJN-RWgu07M3AAT9180UHGN8sXUk6VMqlcRmXkbLRAuSYF6ZTvufBaZE64JEdQyAEfbn7gBhaaARUTqBGkIlr3FsyDU-7SxrUuwKTktQAc9qpJsGo6';

export const REVIEW_UPLOAD_SAMPLE_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCFeB5cdQQEo9fU1XbIqM0efBKYrWzK7_RUl_2zSwqn_qHh2v9lQ552feGhbRRO3rt-jTdtzvuUlT1nxIKLA2ZYfwJYbWxIvJkMVHD5IJb-DrVolGR9Jcj0IqBK4Ggy4nZ2Gv4NIhQeaP9qdZlCidaiXyuH97IM4NPgsNQmXKr0A1zCJZg6r-8QRv8VonerD8d14X-uwJz0Me5KiFUGdc2aLHVzUwkSGXHPHINfJdUHJX5DkpyXp0Mj';

export const PRIORITY_ORDER_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA54iTiK957lFe0lrusKB_dBCbRxo3WWB0pD8XjRBCxrwjCmyZfxJNcQbyMlUxWDQilN9q_Y5W9l0n9yQ5JITdbe7OFdQBlG0DN4xo0kwEroG_DYEOMOUUuzoDLrlsv0MgEEbgBL536NS4O3-S8_mbss1X6ym7qD330Tfo3wqnl6FZosizuFI2f0AZxMF6ssumIxBQUwutY7f4kbZEHoaDSMKVTD6_QXzjvocdWrQxwY1CksMfx3Xu2';

export const INITIAL_USER: UserProfile = {
  name: 'Sarah Jenkins',
  email: 'sarah.jenkins@majucafe.com',
  avatar: SARAH_AVATAR_URL,
  addressLabel: '14 Maple St, 4B',
  addressLine: '14 Maple St, Apt 4B, Brooklyn, NY 11201',
  deliveryTime: '15-20 min',
  courierNote: 'Leave at door, ring bell',
  beans: 340,
  tier: 'Gold Roaster',
  majuBalance: 12.0,
  isSignedIn: true,
};

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: 'maju-macchiato',
    sku: '#C10',
    name: 'Velvet Caramel Macchiato',
    description:
      'Espresso, steamed oat milk, handcrafted Madagascar vanilla & salted caramel drizzle.',
    price: 5.5,
    rating: 4.9,
    category: 'beverages',
    adminCategory: 'coffee',
    badge: 'Best Seller',
    badgeVariant: 'secondary',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBh3LNHGbHVMwpfaiO4BcVAP44GKFsJZNCtJtebBl4tRdGp-Kx2C4NayHVUdu-SE_dB5EpOHZ_GB8mcNef6BHILmQCJi1PHpESiAYEFj6HkEIcZKaPvcmS9mpDSEjGBylO-6ANRXX4LxRG1g9S-ipX-u2UBmKGL2GOxavNce67kN0V711UjotogCh2IqxpB9duEhiXRh57BBo3fv3mdfNXx-emVu5Z2YBknTRguTdT2on1ez9NyZJ4z',
    imageAlt:
      'Velvet caramel macchiato with silky steamed oat milk, espresso layers, and delicate golden caramel drizzle in a handmade ceramic latte mug',
    inStock: true,
    soldThisWeek: 184,
    soldUnit: 'sold this week',
    modifiedAt: 'Modified 2h ago',
    defaultNotes: 'Large · Oat Milk · Extra Shot',
  },
  {
    id: 'maju-matcha',
    sku: '#T04',
    name: 'Matcha Pistachio Latte',
    description:
      'Ceremonial grade Uji matcha, Sicilian roasted pistachio cream, almond milk.',
    price: 6.25,
    rating: 4.9,
    category: 'beverages',
    adminCategory: 'tea',
    badge: 'Staff Pick',
    badgeVariant: 'tertiary',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAFa65r-svOy7Ndr5EbHbCgh4E3klvlMGeCCZa-Wcv4Of-cfnh_IrFqnFCWlaEBSNEMrWQpRScCdLJJsyBFoInj0D2exEtyqj9zbnqOBoBXO-0WEW8ZDwmUwEkEq9vus88RRMfGND_YyaD2osa8jvVzgNQcfsGT1G4PnZ1FaXxJweWZYYyZhiBo0h-TlPMQY5U0itS0J51Sn9QBv1zPAdj_UD3hdbgS0Xtul2oqlqKkWzmF7WNw3OmG',
    imageAlt:
      'Vibrant green matcha pistachio latte with microfoam art and ground pistachio rim in a matte earthy green tumbler cup',
    inStock: true,
    soldThisWeek: 96,
    soldUnit: 'cups sold',
    modifiedAt: 'Modified Yesterday',
    defaultNotes: 'Hot · Pistachio Cream · Honey',
  },
  {
    id: 'maju-truffle-toast',
    sku: '#B08',
    name: 'Truffle Mushroom Toast',
    description:
      'Charred sourdough, pan-roasted wild cremini, garlic thyme butter & white truffle essence.',
    price: 8.9,
    rating: 4.9,
    category: 'meals',
    adminCategory: 'brunch',
    badge: 'Savory',
    badgeVariant: 'container',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAr7C4Wymp0_-UTH7eTkk_39GxXeErW-E8XIcXXZQVH6zaYqQrwu80K026rCRrKx0ePHunwwvoavpa-RkZK-MHFzjDEYflj2aUo8LWebFlGNrwBGNhfonr7HmhGkdOUYZ5tOdvDKiMRLkb4C2uIrwnbfqsHVRlYisCBcOe15h_YBDPEyA0AnbQo_AAdgg31lYjZhUBl6lXdS2bKC3EdJ8dfWI0OKfAsjaJEYmSEANH9X4Z4QIRXTUcA',
    imageAlt:
      'Artisan Truffle Mushroom Toast on thick toasted rustic sourdough bread with sauteed cremini mushrooms and thyme',
    inStock: true,
    soldThisWeek: 62,
    soldUnit: 'plates sold',
    modifiedAt: 'Kitchen: Ready',
    defaultNotes: 'Extra Parmesan · Toasted Crisp',
  },
  {
    id: 'maju-avo-brioche',
    sku: '#B12',
    name: 'Avocado Smash Brioche',
    description:
      'Toasted brioche, fresh Hass avocado smash, free-range poached egg, Urfa chili & Greek feta.',
    price: 9.5,
    rating: 4.9,
    category: 'meals',
    adminCategory: 'brunch',
    badge: 'Popular',
    badgeVariant: 'variant',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCR9vYCmntYtmFysxLTRvXi8cPPdyqgGo1ROGtFhBNMn8Y532XZq1HMH5jU32C6ZtvFGnoyLE6VN6S57VHLykaM1zRu-unaHhxVcweuxm2Wz4QgQ5SBMf14bxhCICEyBfP0QBGB-NZzSC-v_8HdVC8AN3FsEeQNKkH8ZqwdUk8SKlqtqRxYLxG8z-z4OqCXC4ZM86puAtIYcEDJaxhiJrXJRcdGKUTRu8PPlbhE1YMzsiW8JVXWqZYH',
    imageAlt:
      'Avocado smash on toasted golden brioche bread with a soft poached organic egg, chili flakes, and feta',
    inStock: false,
    soldThisWeek: 78,
    soldUnit: 'plates sold',
    modifiedAt: 'Stock Alert',
    missingIngredient: 'Missing Ingredient: Brioche Bread',
    defaultNotes: 'Soft Poached Egg · Chili Crunch',
  },
  {
    id: 'maju-cinnamon-swirl',
    sku: '#P03',
    name: 'Cinnamon Pecan Swirl',
    description:
      'Warm flaky laminated pastry, brown sugar Ceylon cinnamon, toasted Texas pecans & light glaze.',
    price: 4.75,
    rating: 4.8,
    category: 'pastries',
    adminCategory: 'pastries',
    badge: 'Fresh Baked',
    badgeVariant: 'secondary',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBWhkAkgeM00-BmtRZqjEmQr44m6DMvQl-ltk8iZT_JmNcfGAyyg2fJyQ8kru_CtBDLzZzkJpt0L_iMR-1Ky014bZ_IlZg1ORlPPE1KmdGyvQx9iik-Jen-YONEwl5Tx1UM9-cVrB7MYlJ_Ui7APIWMxSxbDvw2a_mxEsgMuEditrrTetZ228BvQes-4SOACrMHX_sXY3vRtrQi9EVeamt2iEZVkXo2yIDWYR48KT1hXZV5Gxd8jJtY',
    imageAlt:
      'Freshly baked cinnamon pecan swirl pastry with flaky caramelized puff pastry layers and toasted pecans',
    inStock: true,
    soldThisWeek: 130,
    soldUnit: 'baked today',
    modifiedAt: 'Fresh from Oven',
    defaultNotes: 'Warmed to perfection',
  },
  {
    id: 'maju-espresso-brownie',
    sku: '#D01',
    name: 'Double Espresso Brownie',
    description:
      '72% Valrhona dark chocolate infused with Maju espresso roast, finished with Maldon sea salt.',
    price: 5.0,
    rating: 4.9,
    category: 'desserts',
    adminCategory: 'pastries',
    badge: 'New',
    badgeVariant: 'container',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCZgnVk1NcWa8aPf87pAEo6sEscj4JFt7k5YYlSN_CjvZC5DzcJtQrSx0ig0wC-Ya58PQxHAmwHAVHEYAO4XBuV6u8ZjOFRXLWw38gK4sdn5a0-pAtQlwoA4DDqUNYMAvUxT-VCed69XKCFQHEx6HnTHoqcWQNK7-ywZ1tEIs-yhh4Cps3lYhCRna-dvd-R2CBV_9x-aJCVqTJnWHSGRK5QidLCYwrLoCi0fZmeRQh2RLv979r1KlEg',
    imageAlt:
      'Dense fudgy double espresso chocolate brownie square with flaky Maldon sea salt on stoneware plate',
    inStock: true,
    soldThisWeek: 84,
    soldUnit: 'sold this week',
    modifiedAt: 'Modified 4h ago',
    defaultNotes: 'Gluten-free · Sea Salt Finish',
  },
  {
    id: 'maju-cardamom-cold-brew',
    sku: '#S01',
    name: 'Cardamom Orange Cold Brew',
    description:
      'Steeped 18h with Valencia citrus peel & green cardamom cream.',
    price: 5.75,
    rating: 5.0,
    category: 'beverages',
    adminCategory: 'seasonal',
    badge: 'Seasonal Special',
    badgeVariant: 'secondary',
    image: SEASONAL_HERO_IMAGE_URL,
    imageAlt:
      'Artisanal glass cup of Cardamom Orange Cold Brew iced coffee with clear ice spheres and blood orange garnish',
    inStock: true,
    soldThisWeek: 112,
    soldUnit: 'Staff Pick',
    modifiedAt: 'Ends in 6 days',
    defaultNotes: '18h Steeped · Blood Orange Peel',
    isSeasonal: true,
  },
];

export const INITIAL_CART: CartItem[] = [
  {
    id: 'cart-1',
    menuItemId: 'maju-macchiato',
    name: 'Velvet Caramel Macchiato',
    price: 6.5,
    quantity: 1,
    notes: 'Large · Oat Milk · Extra Shot',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDgL6CeZpS8Jdp8P2jMv0cooOji5V27gZQKM9HF0DPd1AN8sJQ-PyMvgx-tmiO4HiazL7YSN3kmtIkvW8kSDfjdqe9y8xdZuCKAekPMhPp23FjJ4RU8IU4yva09R4GVkWMX84_ZBTeNPzxkd9xOOJyk2tYVZk4gCtGm_DCRul-p58IwKjIy1Gdtd0MKA1pltsIxug6xWUygowhgirTsatKVn8SmNbMxXkGmz5MD7899sMrdzf77ck6f',
    imageAlt: 'Artisanal layered caramel macchiato in glass tumbler with velvety foam',
  },
  {
    id: 'cart-2',
    menuItemId: 'maju-truffle-toast',
    name: 'Truffle Mushroom Toast',
    price: 8.9,
    quantity: 1,
    notes: 'Extra Parmesan · Toasted Crisp',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD3Gg5ryrYzKhRhLAHOadC7Hkw646t9klG-JDxALvz5Nr2doVLMmOQP0pedGglXf5EKDudoC82w7eC8g8iWzEgh2GyxdVCJP70_nwxtaJ55lHHYUP-3-4WXsCpMdGHvSb75Na8FhV2AiNJwYkUx_o1iB3XjtbRQOZuQNsn9khrU3EVhHq2gCghrFelM-24Qu9V7iXv0o_Cmjun90RMd1VwtaiTOga-5MfavpzVFYwp3Fbzb7pT2d51k',
    imageAlt: 'Golden crisp sourdough toast loaded with sautéed wild forest mushrooms',
  },
  {
    id: 'cart-3',
    menuItemId: 'maju-cinnamon-swirl',
    name: 'Cinnamon Pecan Swirl',
    price: 4.75,
    quantity: 2,
    notes: 'Warmed to perfection',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDTMH-6lRQvaVFqSHmt1-q5MAjR_YHwwUImgg-q3saP9cRCp7CC07MVl18T69RUhC-VD8x9ZNjwiE5Np_CasEbvUstdVaJWHAkwMIp0VZf2lAtp3-1CQIs_GF2Dzmi638-adawX2nfyEAt3QAxCn-KP9FSpQXbgO2XNOQgjnpZ2UWfihMQrGaLGvcr280QiLfSKZokA6SBhJtos2By3dRW5vF0lj_-zr4CRE3hQJggsvCYbWiQ3vsST',
    imageAlt: 'Freshly baked cinnamon pecan swirl pastry with glossy sugar glaze',
  },
];

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: 'MAJU-89421',
    customerName: 'Sarah Jenkins',
    customerAddress: '14 Maple St, Apt 4B, Brooklyn, NY 11201',
    fulfillmentMode: 'delivery',
    status: 'delivery',
    statusLabel: 'Out for Delivery',
    createdAtLabel: 'Today • 10:18 AM',
    etaLabel: '10:18 AM',
    etaMins: 12,
    progressPercent: 78,
    items: [
      {
        name: 'Velvet Caramel Macchiato',
        quantity: 1,
        price: 6.75,
        notes: 'Oat Milk • Extra Hot',
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuDxy26umg7mvLnNW1KQJAc5rctrVNsEsTtaTFtzTJWlJwf5trL5WkDPlgcbi2lmrjUWaFprtlnqtzjZmQP6VUwM9F-dKq8wFjwnnNnhm8RjAeiPJiPFxWXPvW-RUNcj10fSOyOVHIPvxt2ccLSe0M-qMq_JrIsg1lyj-ghJ7Gyq_ZAm856MFrkQRBP8rRcBadgRPNS32whTiq11Hu3QOhAUki3EUSoGl2IXmewHFmpagc-kmyi98DCT',
      },
      {
        name: 'Truffle Mushroom Toast',
        quantity: 1,
        price: 12.5,
        notes: 'Country Sourdough',
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuALSII7_cxrH0DPX8GfK291SynxsgOaoWnbEXpMYSbEazbw0NAoFIRZ2QhpBpljXg8S7pibpSeGjIEI1GER5P1HdWIQNplgtUF5cpI-z9MYTHDidabXTrebbHnRDVaRyg3gggJ3xyWxI4K4fscutTnZAJsDM1W-nY9R59w0HW4NFVHR1E6C_YSQ9IWgDC8CtEl2SLMLjQqpEA6517Ko_76U-1p7XbPweWznZffn1CRfg4dM9EbUtPXE',
      },
      {
        name: 'Cinnamon Pecan Swirl',
        quantity: 2,
        price: 4.5,
        notes: 'Warmed',
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuCrZCQC40p4iwWUKc78Jr_Tkl9Fn-FNoDMaS3r_DU6sFy4vOf9Yrxm54C0_kmCcBX7fmOAhryTG1dQ0oIDbg1jPEWRwrLtXhhCcPIrGz24TUhOGPvRwFqkGbwrDCKjILj3j7i03sw9rpc-lmyuqTEJy25hsLkPdPDvfnAzyE-c1DqR0se5315C2_YLqjgxWigFsr5IOR5-muveJI-_7qyoKPP9q8cpWLg-Xf1Ll-Z0HpEAn8eiprSKb',
      },
    ],
    subtotal: 24.9,
    discount: 4.03,
    deliveryFee: 2.5,
    packagingFee: 1.2,
    taxAndTip: 0,
    total: 24.57,
    paymentMethodLabel: 'Apple Pay',
    beansEarned: 48,
    baristaName: 'Barista Leo',
    courierName: 'Alex Miller',
    courierRating: 4.95,
    courierVehicle: 'Vespa E-Scooter • 320 deliveries',
    courierLocation: 'Valencia St & 19th St',
    courierDistance: '0.8 miles away',
    courierNote: 'Leave at door, ring bell',
  },
  {
    id: 'MAJU-89429',
    customerName: 'Liam Vance',
    customerAddress: '88 Clinton St, Brooklyn, NY',
    fulfillmentMode: 'delivery',
    status: 'incoming',
    statusLabel: 'Incoming',
    createdAtLabel: '2 mins ago',
    etaLabel: '10:34 AM',
    etaMins: 22,
    progressPercent: 18,
    items: [
      {
        name: 'Artisanal Cold Brew',
        quantity: 1,
        price: 6.25,
        notes: 'Oat Milk, +1 Shot',
        image: SEASONAL_HERO_IMAGE_URL,
      },
      {
        name: 'Butter Croissant',
        quantity: 1,
        price: 5.25,
        notes: 'Warmed',
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuBNxb1wMwfWOBs13zA6RxVwvNZg4eDg4_U4mlcNzoOYtEvYI_-pEl5OAT2ZB7li44LL8H8QKBEjKzBpAwL1ZzgaPTwuc904QniHC3JKqmJDFnIhT8sUWbNIUDyuKn77W_UOWKZ1sdivKmwY-QuFV8u0_gl_1vdbY5sR41ztWg6sITk0zwVLiin5vB1YQrPLV1w9ec18mEAq-mZ_jcZncJ_62jkIfh1Dh08r4PIniVt0YEOkgRZeAxOB',
      },
    ],
    subtotal: 11.5,
    discount: 0,
    deliveryFee: 2.0,
    packagingFee: 1.0,
    taxAndTip: 0,
    total: 14.5,
    paymentMethodLabel: 'Credit Card •••• 4829',
    beansEarned: 29,
    baristaName: 'Barista Leo',
    courierName: 'Marcus V.',
    courierRating: 4.9,
    courierVehicle: 'Express Moto • 210 deliveries',
    courierLocation: 'Franklin Ave Roastery',
    courierDistance: '1.2 miles away',
    courierNote: 'Text upon arrival',
  },
  {
    id: 'MAJU-89418',
    customerName: 'Maya Lin',
    customerAddress: 'Pickup Shelf #3 (Pre-paid)',
    fulfillmentMode: 'pickup',
    status: 'prep',
    statusLabel: 'Ready for Pickup',
    createdAtLabel: '22 mins ago',
    etaLabel: 'Ready Now',
    etaMins: 2,
    progressPercent: 85,
    items: [
      {
        name: 'Matcha Pistachio Latte',
        quantity: 1,
        price: 6.5,
        notes: 'Hot • Oat Milk',
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuBp3EKoZF0wyKm5cdPT5Hj_63YCB4IiwmRgBQQO-qd8KlumkZr-bBZ9dRcmEK7Ck_QfoczzaatKUBrhNzDaP0qng6LXVTyYaYKTcbxvcLGdGqhr_LfGhhkZ56z321l0yYkD9XRq_2v_4hU7ijW5Fy-ieGkKNBwS7-4wVuuzygQtlT_RfuJrWsGw-a1V04RT9ng5e1hXTbELyERUTbqmDqR9nbBe1CDLcZ_mFyUxM56SCj0snrfBBhwl',
      },
    ],
    subtotal: 6.5,
    discount: 0,
    deliveryFee: 0,
    packagingFee: 0,
    taxAndTip: 0,
    total: 6.5,
    paymentMethodLabel: 'Maju Balance',
    beansEarned: 13,
    baristaName: 'Barista Maya',
    courierName: 'Takeaway Stand',
    courierRating: 5.0,
    courierVehicle: 'Pickup Shelf #3',
    courierLocation: 'Franklin Ave Roastery',
    courierDistance: 'In Store',
    courierNote: 'Pre-paid takeaway',
  },
  {
    id: 'MAJU-86102',
    customerName: 'Sarah Jenkins',
    customerAddress: '14 Maple St, Apt 4B, Brooklyn, NY 11201',
    fulfillmentMode: 'delivery',
    status: 'completed',
    statusLabel: 'Delivered',
    createdAtLabel: 'Yesterday • 8:40 AM',
    etaLabel: '8:58 AM',
    etaMins: 0,
    progressPercent: 100,
    items: [
      {
        name: 'Iced Oat Vanilla Latte',
        quantity: 1,
        price: 6.5,
        notes: 'Large • Madagascar Vanilla • Less Ice',
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuAVC7GzhSvZ0DvquqIuo2Bm9cIT1Gyg4lk8YwlL0tLAiTxojvEXXQHZFQmmlTjTPKSvZ-ayEP_XHXmg5fn2rLjsJiPXKdPVWUv6foQhZ4lyWINun6pa026MqpAM-SFvVZvKAjz4Lrr_wC0asXnOkj-9TKxVwQbL66v0De2V1E_DG-C0wLGDFF7KVuZYUQaksxBsn0pHbdontWUrlGzJB23g97wJ-ew-mBI1joFsrAEUBgeZjt1UjM-U',
      },
      {
        name: 'Avocado Smash Brioche',
        quantity: 1,
        price: 9.5,
        notes: 'Flaky Brioche',
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuCR9vYCmntYtmFysxLTRvXi8cPPdyqgGo1ROGtFhBNMn8Y532XZq1HMH5jU32C6ZtvFGnoyLE6VN6S57VHLykaM1zRu-unaHhxVcweuxm2Wz4QgQ5SBMf14bxhCICEyBfP0QBGB-NZzSC-v_8HdVC8AN3FsEeQNKkH8ZqwdUk8SKlqtqRxYLxG8z-z4OqCXC4ZM86puAtIYcEDJaxhiJrXJRcdGKUTRu8PPlbhE1YMzsiW8JVXWqZYH',
      },
    ],
    subtotal: 16.0,
    discount: 0,
    deliveryFee: 0,
    packagingFee: 0,
    taxAndTip: 0,
    total: 16.0,
    paymentMethodLabel: 'Apple Pay •••• 4128',
    beansEarned: 32,
    baristaName: 'Barista Leo',
    courierName: 'Alex Miller',
    courierRating: 4.95,
    courierVehicle: 'Vespa E-Scooter',
    courierLocation: 'Delivered',
    courierDistance: '0.0 miles',
    courierNote: 'Delivered at doorstep',
  },
  {
    id: 'MAJU-79340',
    customerName: 'Sarah Jenkins',
    customerAddress: 'Franklin Ave Takeaway Counter',
    fulfillmentMode: 'pickup',
    status: 'completed',
    statusLabel: 'Delivered',
    createdAtLabel: 'Oct 18 • 3:15 PM',
    etaLabel: '3:25 PM',
    etaMins: 0,
    progressPercent: 100,
    items: [
      {
        name: 'Matcha Pistachio Latte',
        quantity: 1,
        price: 6.25,
        notes: 'Hot • Pistachio Cream • Honey',
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuBp3EKoZF0wyKm5cdPT5Hj_63YCB4IiwmRgBQQO-qd8KlumkZr-bBZ9dRcmEK7Ck_QfoczzaatKUBrhNzDaP0qng6LXVTyYaYKTcbxvcLGdGqhr_LfGhhkZ56z321l0yYkD9XRq_2v_4hU7ijW5Fy-ieGkKNBwS7-4wVuuzygQtlT_RfuJrWsGw-a1V04RT9ng5e1hXTbELyERUTbqmDqR9nbBe1CDLcZ_mFyUxM56SCj0snrfBBhwl',
      },
      {
        name: 'Double Espresso Brownie',
        quantity: 1,
        price: 5.0,
        notes: 'Gluten-free',
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuCZgnVk1NcWa8aPf87pAEo6sEscj4JFt7k5YYlSN_CjvZC5DzcJtQrSx0ig0wC-Ya58PQxHAmwHAVHEYAO4XBuV6u8ZjOFRXLWw38gK4sdn5a0-pAtQlwoA4DDqUNYMAvUxT-VCed69XKCFQHEx6HnTHoqcWQNK7-ywZ1tEIs-yhh4Cps3lYhCRna-dvd-R2CBV_9x-aJCVqTJnWHSGRK5QidLCYwrLoCi0fZmeRQh2RLv979r1KlEg',
      },
    ],
    subtotal: 11.25,
    discount: 0,
    deliveryFee: 0,
    packagingFee: 0,
    taxAndTip: 0,
    total: 11.25,
    paymentMethodLabel: 'Credit Card •••• 4829',
    beansEarned: 22,
    baristaName: 'Barista Leo',
    courierName: 'Takeaway Stand',
    courierRating: 5.0,
    courierVehicle: 'Counter Pickup',
    courierLocation: 'Picked up',
    courierDistance: '0.0 miles',
    courierNote: 'Counter pickup',
  },
];

export const INITIAL_TICKETS: SupportTicket[] = [];
