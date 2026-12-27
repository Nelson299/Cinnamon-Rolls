// ============================================================
//  BAKES BY EL — site settings
//  This is the one file to edit each week (flavors, photos, etc.)
// ============================================================

window.BAKERY = {
  name: 'Bakes by El',
  venmoUser: 'ellinelson1',
  textNumber: '(701) 306-9643',
  deliveryArea: 'Anywhere within 20 miles of West Fargo, ND',

  // Paste your Google Apps Script web app URL here (see README.md, step 2).
  // Until this is filled in, orders and email sign-ups are NOT saved anywhere.
  ordersEndpoint: 'https://script.google.com/macros/s/AKfycbx1cCTByRdg0kQxofDuTqHtCYGS3Eqy-2Czlea2bETVFC8h_DzzH9KlhjrPXVVTCkBp/exec',

  // Ordering window, in Central Time. Opens Sunday 12:00 AM,
  // closes Thursday at 8 PM. Delivery is the Saturday after.
  timeZone: 'America/Chicago',
  closeDay: 4,      // 0 = Sunday ... 4 = Thursday
  closeHour: 20,    // 24-hour clock, 20 = 8 PM

  // Pop up week. While enabled, online ordering and delivery are switched
  // off and the site points visitors to the pop up instead.
  // Set enabled to false to go back to normal Saturday deliveries.
  popUp: {
    enabled: false,
    place: 'Eco Chic',
    date: 'Friday, November 27',
    time: '10 AM'
  },

  // Away week (out of town). While enabled, weekly ordering is switched off
  // and customers are pointed to the special order request form instead.
  // Set enabled to false to go back to normal Saturday deliveries.
  away: {
    enabled: false
  },

  // Special order requests (request.html): minimum rolls of each flavor.
  // Customers can pick from this week's flavors and all saved flavors.
  specialOrderMin: 6,
  // Saved flavors to leave OFF the special order list.
  specialOrderHide: ['Strawberry Rhubarb'],

  // This week's menu.
  // price: every item is $4. (If you change prices, priceFor_ in
  // apps-script/Code.gs has to match, then redeploy the script.)
  // Items sold in packs (like scones) add: unit (shown after the price),
  // cartName (shown in the cart/sheet), countNoun (for totals), label, badge.
  flavors: [
    {
      id: 'original',
      name: 'Original Cinnamon Roll',
      price: 4,
      gourmet: false,
      desc: 'Soft dough, brown-sugar cinnamon filling, cream cheese icing.',
      ingredients: 'Flour, butter, brown sugar, cinnamon, milk, eggs, powdered sugar, cream cheese, yeast, sugar, vanilla',
      allergens: 'Wheat, milk, eggs',
      img: 'images/original.webp'
    },
    {
      id: 'cranberry-orange',
      name: 'Cranberry Orange Sweet Rolls',
      price: 4,
      gourmet: true,
      desc: 'Soft sweet rolls swirled with a tart cranberry orange filling, topped with cream cheese icing.',
      ingredients: 'Flour, butter, sugar, milk, eggs, yeast, cranberries, orange juice and zest, cream cheese, powdered sugar, vanilla',
      allergens: 'Wheat, milk, eggs',
      img: 'images/cranberry-orange.webp'
    },
    {
      id: 'triple-chocolate-scones',
      name: 'Triple Chocolate Scones',
      price: 4,                       // per pack of 2
      gourmet: false,
      label: 'New this week',
      badge: 'Scones',
      unit: 'for 2 scones',
      cartName: 'Triple Chocolate Scones (pack of 2)',
      countNoun: ['pack of scones', 'packs of scones'],
      desc: 'Rich chocolate scones with chocolate chips and a chocolate drizzle. Sold in pairs: 2 for $4.',
      ingredients: 'Flour, cocoa powder, butter, sugar, baking powder, salt, heavy cream, eggs, chocolate chips, chocolate, powdered sugar, vanilla',
      allergens: 'Wheat, milk, eggs, soy',
      img: 'images/triple-chocolate-scones.png'
    }
  ],

  // "Past & future flavors" section on the homepage.
  pastAndFuture: [
    { name: 'Salted Caramel Pumpkin', img: 'images/salted-caramel-pumpkin.webp' },
    { name: 'Funfetti', img: 'images/funfetti.png' },
    { name: 'Tres Leches', img: 'images/tres-leches.webp' }
  ],

  // Saved flavors for later weeks. Not shown on the site.
  // To bring one back, copy it into `flavors` (or `pastAndFuture`) above.
  // Photos for all of these are kept in the images/ folder.
  flavorLibrary: [
    {
      id: 'blueberry-scones',
      name: 'Blueberry Scones',
      price: 4,                       // per pack of 2
      gourmet: false,
      badge: 'Scones',
      unit: 'for 2 scones',
      cartName: 'Blueberry Scones (pack of 2)',
      countNoun: ['pack of scones', 'packs of scones'],
      desc: 'Buttery, tender scones packed with blueberries. Sold in pairs: 2 for $4.',
      ingredients: 'Flour, butter, sugar, baking powder, salt, heavy cream, eggs, blueberries, vanilla',
      allergens: 'Wheat, milk, eggs',
      img: 'images/blueberry-scones.webp'
    },
    {
      id: 'original',
      name: 'Original Cinnamon Roll',
      price: 4,
      gourmet: false,
      desc: 'Soft dough, brown-sugar cinnamon filling, cream cheese icing.',
      ingredients: 'Flour, butter, brown sugar, cinnamon, milk, eggs, powdered sugar, cream cheese, yeast, sugar, vanilla',
      allergens: 'Wheat, milk, eggs',
      img: 'images/original.webp'
    },
    {
      id: 'cookie-dough',
      name: 'Chocolate Chip Cookie Dough',
      price: 4,
      gourmet: true,
      desc: 'Our original roll with a chocolate chip cookie dough filling, topped with mini chocolate chip cookies.',
      ingredients: 'Everything in the original, plus chocolate chips and chocolate chip cookies',
      allergens: 'Wheat, milk, eggs, soy',
      img: 'images/cookie-dough.webp'
    },
    {
      id: 'banana-bread',
      name: 'Banana Bread',
      price: 4,
      gourmet: true,
      desc: 'Our original roll with a sweet banana filling, topped with cream cheese icing.',
      ingredients: 'Everything in the original, plus bananas',
      allergens: 'Wheat, milk, eggs',
      img: 'images/banana-bread.webp'
    },
    {
      id: 'gingerbread',
      name: 'Gingerbread',
      price: 4,
      gourmet: true,
      desc: 'Our original roll with a warm gingerbread-spiced filling and cream cheese icing.',
      ingredients: 'Everything in the original, plus molasses, ginger, cloves and nutmeg',
      allergens: 'Wheat, milk, eggs',
      img: 'images/gingerbread.webp'
    },
    {
      id: 'mocha',
      name: 'Mocha',
      price: 4,
      gourmet: true,
      desc: 'Our original roll with a cocoa and coffee filling under mocha cream cheese icing.',
      ingredients: 'Everything in the original, plus cocoa powder and coffee',
      allergens: 'Wheat, milk, eggs',
      img: 'images/mocha.png'
    },
    {
      id: 'salted-caramel',
      name: 'Salted Caramel',
      price: 4,
      gourmet: true,
      desc: 'Our original roll drizzled with homemade caramel and a pinch of sea salt.',
      ingredients: 'Everything in the original, plus caramel (sugar, butter, heavy cream) and sea salt',
      allergens: 'Wheat, milk, eggs',
      img: 'images/salted-caramel.webp'
    },
    {
      id: 'apple-cinnamon',
      name: 'Apple Cinnamon',
      price: 4,
      gourmet: true,
      desc: 'Our original roll with warm cinnamon apples under cream cheese icing.',
      ingredients: 'Everything in the original, plus apples and cornstarch',
      allergens: 'Wheat, milk, eggs',
      img: 'images/apple.webp'
    },
    {
      id: 'raspberry',
      name: 'Raspberry',
      price: 4,
      gourmet: true,
      desc: 'Our original roll swirled with a sweet raspberry filling under cream cheese icing.',
      ingredients: 'Everything in the original, plus raspberries and cornstarch',
      allergens: 'Wheat, milk, eggs',
      img: 'images/raspberry.webp'
    },
    {
      id: 'chai',
      name: 'Chai',
      price: 4,
      gourmet: true,
      desc: 'Our original roll with a warm chai-spiced filling and chai cream cheese icing.',
      ingredients: 'Everything in the original, plus chai spices (cardamom, ginger, cloves, nutmeg, black pepper)',
      allergens: 'Wheat, milk, eggs',
      img: 'images/chai.webp'
    },
    {
      id: 'caramel-apple',
      name: 'Caramel Apple',
      price: 4,
      gourmet: true,
      desc: 'Our original roll filled with cinnamon apples and drizzled with homemade caramel.',
      ingredients: 'Everything in the original, plus apples, cornstarch and caramel (sugar, butter, heavy cream)',
      allergens: 'Wheat, milk, eggs',
      img: 'images/caramel-apple.webp'
    },
    {
      id: 'maple-pecan',
      name: 'Maple Pecan',
      price: 4,
      gourmet: true,
      desc: 'Our original roll with maple cream cheese icing and toasted pecans.',
      ingredients: 'Everything in the original, plus pecans and maple syrup',
      allergens: 'Wheat, milk, eggs, tree nuts (pecans)',
      img: 'images/maple-pecan.webp'
    },
    {
      id: 'peach-cobbler',
      name: 'Peach Cobbler',
      price: 4,
      gourmet: true,
      desc: 'Our original roll with sweet cinnamon peaches and a buttery cobbler crumble.',
      ingredients: 'Everything in the original, plus peaches and cornstarch',
      allergens: 'Wheat, milk, eggs',
      img: 'images/peach-cobbler.webp'
    },
    {
      id: 'cookies-and-cream',
      name: 'Cookies and Cream',
      price: 4,
      gourmet: true,
      desc: 'Our original roll loaded with crushed Oreo cookies.',
      ingredients: 'Everything in the original, plus Oreo cookies',
      allergens: 'Wheat, milk, eggs, soy',
      img: 'images/cookies-and-cream.webp'
    },
    {
      id: 'strawberry-rhubarb',
      name: 'Strawberry Rhubarb',
      price: 4,
      gourmet: true,
      desc: 'Our original roll with a sweet-tart strawberry rhubarb filling.',
      ingredients: 'Everything in the original, plus strawberries, rhubarb and cornstarch',
      allergens: 'Wheat, milk, eggs',
      img: 'images/strawberry-rhubarb.webp'
    },
    {
      id: 'biscoff',
      name: 'Biscoff',
      price: 4,
      gourmet: true,
      desc: 'Our original roll with Biscoff cookie butter, topped with crushed Biscoff cookies.',
      ingredients: 'Everything in the original, plus Biscoff cookies and Biscoff cookie butter',
      allergens: 'Wheat, milk, eggs, soy',
      img: 'images/biscoff-2.webp' // other photo: images/biscoff.webp
    },
    { name: 'Pumpkin', img: 'images/pumpkin.webp' },
    { name: 'Banana Bread', img: 'images/banana-bread.webp' },
    { name: 'Tiramisu', img: 'images/tiramisu.webp' },
    { name: 'Butter Pecan', img: 'images/butter-pecan.webp' },
    {
      id: 'funfetti',
      name: 'Funfetti',
      price: 4,
      gourmet: true,
      desc: 'Our original roll with a cake batter filling and sprinkles under cream cheese icing.',
      ingredients: 'Flour, yeast, salt, eggs, sugar, milk, butter, cake batter extract, sprinkles, heavy cream, vanilla extract, powdered sugar, cream cheese',
      allergens: 'Wheat, milk, eggs',
      img: 'images/funfetti.png'
    },
    {
      id: 'blueberry',
      name: 'Blueberry',
      price: 4,
      gourmet: true,
      desc: 'Our original roll swirled with a sweet blueberry filling and blueberry cream cheese icing.',
      ingredients: 'Everything in the original, plus blueberries and cornstarch',
      allergens: 'Wheat, milk, eggs',
      img: 'images/blueberry.webp'
    },
    { name: 'Tres Leches', img: 'images/tres-leches.webp' }
  ]
};
