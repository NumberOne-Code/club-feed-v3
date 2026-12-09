/* Shared posting context: which club, which designation (company) and,
   optionally, which product/service a post is attached to.
   Used by screen_4.html (feed "Post in" sheet) and create_post.html. */
(function () {
  var CLUBS = {
    'Founders Circle': { members: '1.2k members', joined: true, roles: ['CEO@Apple', 'MD@Samsung', 'GM@Nokia'] },
    'Hardware & IoT': { members: '412 members', joined: false, roles: ['MD@Samsung', 'GM@Nokia'] },
    'Tech Builders': { members: '868 members', joined: false, roles: ['CEO@Apple'] },
    'Growth & Hustle': { members: '540 members', joined: false, roles: ['GM@Nokia', 'CEO@Apple'] },
    'Green Ventures': { members: '156 members', joined: false, roles: ['MD@Samsung'] }
  };

  /* Sample catalogue: products and services per company. */
  var PRODUCTS = {
    'Apple': [
      { name: 'iPhone 17 Pro', kind: 'Product', note: 'Bulk orders for teams' },
      { name: 'MacBook Pro M5', kind: 'Product', note: 'Enterprise pricing' },
      { name: 'AppleCare for Business', kind: 'Service', note: 'Device support plans' }
    ],
    'Samsung': [
      { name: 'Galaxy S26 Ultra', kind: 'Product', note: 'Corporate fleet deals' },
      { name: 'Smart Signage QM Series', kind: 'Product', note: 'Retail & office displays' },
      { name: 'Knox Device Management', kind: 'Service', note: 'Secure MDM for teams' }
    ],
    'Nokia': [
      { name: 'Private 5G Network', kind: 'Service', note: 'Factories & campuses' },
      { name: 'Nokia XR21', kind: 'Product', note: 'Rugged phones for field teams' }
    ]
  };

  var KEY = 'postAs';
  function companyOf(role) { return (role || '').split('@')[1] || ''; }

  function load() {
    var s = null;
    try { s = JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (!s || !CLUBS[s.club] || CLUBS[s.club].roles.indexOf(s.role) === -1) {
      s = { club: 'Founders Circle', role: CLUBS['Founders Circle'].roles[0], product: null };
    }
    if (s.product && companyOf(s.role) !== s.product.company) s.product = null;
    return s;
  }
  function save(s) {
    try { sessionStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
  }
  /* Changing club/designation keeps the product only if it belongs to the same company. */
  function setPostAs(s, club, role) {
    s.club = club;
    s.role = CLUBS[club].roles.indexOf(role) !== -1 ? role : CLUBS[club].roles[0];
    if (s.product && s.product.company !== companyOf(s.role)) s.product = null;
    save(s);
    return s;
  }

  window.POST_CTX = { CLUBS: CLUBS, PRODUCTS: PRODUCTS, companyOf: companyOf, load: load, save: save, setPostAs: setPostAs };
})();
