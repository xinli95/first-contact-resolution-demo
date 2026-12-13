export const topics = {
  stranded: { name: 'Stranded inventory', category: 'Inventory', icon: 'boxes', signals: ['stranded', 'stranded inventory', 'inactive offer', 'inactive listing', 'no active offer', 'fba stock'] },
  inbound: { name: 'Inbound shipment', category: 'Fulfillment by Amazon', icon: 'truck', signals: ['shipment', 'shipping queue', 'receiving', 'checked in', 'carrier', 'delivered', 'units received', 'missing units', 'reconciliation', 'inbound'] },
  returns: { name: 'Seller-fulfilled return', category: 'Orders & returns', icon: 'return', signals: ['return', 'returns', 'return request', 'replacement', 'manage returns', 'authorize', 'refund', 'buyer sent back', 'customer sent back'] },
  listing: { name: 'Search-suppressed listing', category: 'Listings', icon: 'tag', signals: ['search suppressed', 'search suppression', 'suppressed', 'hidden from search', 'product image', 'main image', 'listing image', 'image requirements', 'missing attributes'] },
  account: { name: 'Identity verification', category: 'Account setup', icon: 'user', signals: ['identity verification', 'verify identity', 'verify my identity', 'verify account', 'verification', 'proof of address', 'government issued id', 'registration', 'register', 'photo id'] },
  coupons: { name: 'Set up a coupon', category: 'Sales & promotions', icon: 'spark', signals: ['coupon', 'coupons', 'discount code', 'coupon budget', 'redemptions', 'promotions', 'advertising'] },
};

export const cases = [
  { id: 'DEMO-101', topic: 'stranded', seller: 'Maya Chen', shop: 'Juniper Goods', subject: 'FBA inventory is showing as stranded', message: 'Hi, I have 24 units of SKU JG-MUG-01 at an Amazon fulfillment center, but the listing is inactive and the units show as stranded. Where do I check what caused this, and how can I make the units available again?\n\nThanks,\nMaya' },
  { id: 'DEMO-102', topic: 'inbound', seller: 'Jordan Lee', shop: 'Northline Studio', subject: 'Carrier says delivered, but FBA shows Receiving', message: 'Hi, my FBA shipment FBA-DEMO-102 was delivered by the carrier. Seller Central still says Receiving and only some units are visible. Where can I check the shipment status, and what should I do if the missing units never show up?\n\nThanks,\nJordan' },
  { id: 'DEMO-103', topic: 'returns', seller: 'Sam Rivera', shop: 'Fieldwork Supply', subject: 'Do I need to authorize this return?', message: 'Hi, a customer opened a return request on an order I shipped myself. Where can I see if Amazon already authorized it, and how do I tell if there is any pending action for me?\n\nSam' },
  { id: 'DEMO-104', topic: 'listing', seller: 'Avery Brooks', shop: 'Kindred Home', subject: 'Listing suppressed after image update', message: 'Hello, my listing for SKU KH-LAMP-04 stopped showing in Amazon search after I updated the main image. It now says search suppressed. How do I find the reason and upload a replacement?\n\nAvery' },
  { id: 'DEMO-105', topic: 'account', seller: 'Alex Kim', shop: 'Cedar Paper Co.', subject: 'Which documents do I need to verify my identity?', message: 'Hi, I am registering my US seller account and have reached identity verification. What documents should I prepare, and where do I submit them?\n\nAlex' },
  { id: 'DEMO-106', topic: 'coupons', seller: 'Taylor Reed', shop: 'Daybreak Kitchen', subject: 'How can I set up my first coupon?', message: 'Hi, I would like to run a coupon on one of my products. Where do I start in Seller Central, and where can I review the budget before publishing it?\n\nTaylor' },
  { id: 'DEMO-107', topic: 'unknown', seller: 'Casey Morgan', shop: 'Moss & Co.', subject: 'Can someone help me?', message: 'Hi, something seems wrong and I am stuck. Can someone take a look and tell me what I should do?\n\nCasey' },
];

export const articles = [
  {
    id: 'H01', topic: 'stranded', title: 'Resolve stranded inventory issues', publisher: 'Amazon Seller Central',
    url: 'https://sellercentral.amazon.com/help/hub/reference/external/GEYJTVJPWRYUTADQ?locale=en-EN',
    summary: 'Fix stranded inventory shows the reason and recommended action for each affected SKU. The appropriate fix depends on the reason shown.',
    steps: ['Open Fix stranded inventory in Seller Central and search for the affected SKU.', 'Review the Stranded reason and its recommended action. If the recommendation is to reactivate the offer, follow the listing steps shown there.'],
    keywords: 'stranded inventory sku units inactive listing reason recommendation restore reactivate active offer fulfillment center',
  },
  {
    id: 'H02', topic: 'stranded', title: 'FBA inventory management', publisher: 'Sell on Amazon',
    url: 'https://sell.amazon.com/blog/fba-inventory',
    summary: 'Stranded inventory is stock at an Amazon fulfillment center without an active offer. Depending on the situation, a seller can reactivate the offer or arrange removal.',
    steps: ['If you cannot reactivate the offer, review removal options for those units in Seller Central.'],
    keywords: 'stranded stock listing no active offer removal available stored sell warehouses units',
  },
  {
    id: 'H03', topic: 'inbound', title: 'Track an FBA shipment', publisher: 'Sell on Amazon',
    url: 'https://sell.amazon.com/blog/fba-shipment-tracking',
    summary: 'The Shipping Queue links to Shipment summary. Shipment events shows inbound progress, while Contents displays expected units and units located.',
    steps: ['Open the Shipping Queue, find your shipment, and select Track shipment. In Shipment summary, review Shipment events and compare expected and located units under Contents.'],
    keywords: 'shipment shipping queue fba track shipment summary receiving delivered carrier check units received',
  },
  {
    id: 'H04', topic: 'inbound', title: 'Reconcile an inbound discrepancy', publisher: 'Sell on Amazon',
    url: 'https://sell.amazon.com/blog/fba-shipment-tracking',
    summary: 'For eligible discrepancies on closed shipments, the Contents tab offers actions such as reporting a quantity difference or requesting research with supporting documents.',
    steps: ['If there is still a discrepancy once the shipment is closed, check for an eligible reconciliation action in Contents and submit the requested information there.'],
    keywords: 'shipment missing units partial shortage difference discrepancy reconciliation closed proof delivery eligibility receiving',
  },
  {
    id: 'H05', topic: 'returns', title: 'Manage seller-fulfilled returns', publisher: 'Amazon Seller Central',
    url: 'https://sellercentral.amazon.com/help/hub/reference/external/G200708210?locale=en_us',
    summary: 'The returns page shows the status and outstanding actions on a request. Amazon automatically authorizes eligible US requests, and some requests need manual review.',
    steps: ['Check the request status and any pending actions. Eligible US return requests may already be authorized. If the case requires manual authorization, review the available action on that request.'],
    keywords: 'return refund order buyer authorize authorized manual pending status request seller fulfilled',
  },
  {
    id: 'H06', topic: 'returns', title: 'Use the Manage Returns page', publisher: 'Amazon Seller Central',
    url: 'https://sellercentral.amazon.com/gp/help/external/GJD7X9PEBKQVZ2RZ',
    summary: 'Under Orders, Manage Returns lets sellers choose the seller-fulfilled channel and find a request using its order ID or other filters.',
    steps: ['In Seller Central, open Orders, then Manage Returns. Select the seller-fulfilled channel and search for the order ID.'],
    keywords: 'orders manage returns order id locate search where seller fulfilled self shipped request',
  },
  {
    id: 'H07', topic: 'listing', title: 'Fix a suppressed listing', publisher: 'Amazon Seller Central',
    url: 'https://sellercentral.amazon.com/gp/help/external/G200898440?locale=en-US',
    summary: 'Manage All Inventory surfaces suppressed listings and their next steps. Missing required listing details or images can affect search visibility.',
    steps: ['Open Manage All Inventory and check the listing under Activate listings. Select the next steps for the SKU to see what Amazon flagged.'],
    keywords: 'listing search suppression suppressed fix missing information attributes visibility hidden inactive sku',
  },
  {
    id: 'H08', topic: 'listing', title: 'Resolve image suppression', publisher: 'Amazon Seller Central',
    url: 'https://sellercentral.amazon.com/gp/help/external/GT8RSE9S9NK4LP6Z?locale=en_us',
    summary: 'If the issue is the main image, review the stated compliance reason and replace the flagged main image with one that meets the image requirements.',
    steps: ['If Amazon flagged the main image, review the image requirements and upload a compliant replacement as the main image.'],
    keywords: 'search suppressed image main image replacement compliance upload picture product',
  },
  {
    id: 'H09', topic: 'account', title: 'Seller registration and identity verification', publisher: 'Sell on Amazon',
    url: 'https://sell.amazon.com/sell/registration-guide',
    summary: 'The US registration flow asks for identity and address documents. The verification screen may prompt for photo verification or a video call.',
    steps: ['Have a government-issued ID and the requested proof of address ready. Follow the upload instructions in the identity verification step of your seller registration.', 'Complete the verification option shown in the registration flow. It may ask for a photo or a video call. Use the secure registration screen for your documents.'],
    keywords: 'seller account registration verify identity documents proof address government id secure upload video',
  },
  {
    id: 'H10', topic: 'coupons', title: 'Create a seller coupon', publisher: 'Sell on Amazon',
    url: 'https://sell.amazon.com/blog/seller-promotions',
    summary: 'The Coupons tool is in the Advertising menu. The creation flow collects product selection, the discount, campaign dates, and budget.',
    steps: ['In Seller Central, go to Advertising, then Coupons, and start a new coupon. Select an eligible product and enter the discount, dates, and budget.'],
    keywords: 'coupon sale promotion advertising create new product discount dates settings eligible',
  },
  {
    id: 'H11', topic: 'coupons', title: 'Review coupon costs and budget', publisher: 'Sell on Amazon',
    url: 'https://sell.amazon.com/blog/amazon-coupon-cost-budget',
    summary: 'The coupon creation flow shows costs before submission. The Coupons dashboard also provides reporting after launch.',
    steps: ['Review the costs and campaign budget shown during setup before submitting the coupon. Once it runs, check the Coupons dashboard for performance.'],
    keywords: 'coupon budget cost before publish submission estimate redemption monitor performance',
  },
];

export const history = [
  ['R01', 'stranded', 'Stranded units after an offer went inactive', 'My FBA units show stranded after my mug listing went inactive. Where can I find the reason?', 'Hi there, thanks for reaching out. Open Fix stranded inventory and find the affected SKU. Review the reason and suggested action for that SKU, then follow the applicable steps. If the reason is unclear, tell us what the dashboard shows.'],
  ['R02', 'stranded', 'FBA stock with no active offer', 'Items are in the fulfillment center, but they show as stranded and cannot be sold. Can I restore them?', 'Hello, thanks for the details. Check the SKU in Fix stranded inventory first. If the dashboard recommends reactivating the offer, follow that workflow. If the offer cannot be restored, check the removal options.'],
  ['R03', 'stranded', 'Next step after a stranded inventory alert', 'I received a stranded inventory alert and need to know whether I can reactivate the affected SKU.', 'Hi there, start with the SKU in Fix stranded inventory. The reason and recommended action on that row tell you which workflow applies. If you get stuck, share the reason label shown for that SKU.'],
  ['R04', 'inbound', 'Carrier delivered an inbound shipment', 'Carrier tracking shows delivered but Seller Central shows my FBA shipment is receiving. Where do I look?', 'Hi there, thanks for reaching out. Open the Shipping Queue and select Track shipment. Compare the Shipment events and Contents tabs before deciding whether there is a discrepancy.'],
  ['R05', 'inbound', 'Only part of an inbound shipment was located', 'I sent 30 units and only 18 show as received. How can I reconcile the missing units if it is closed?', 'Hello, thanks for the details. Compare the expected and located units in Contents. After the shipment closes, check whether Contents offers a reconciliation action and provide the supporting documents requested there.'],
  ['R06', 'returns', 'Check whether Amazon authorized a return', 'A buyer asked for a return on an order I fulfilled. Do I need to authorize it or has it already been approved?', 'Hi there, thanks for reaching out. Find the order under Manage Returns and inspect the request status. If a manual action is required, open the authorization action on that request.'],
  ['R07', 'returns', 'Locate a seller-fulfilled return request', 'Where can I find a seller fulfilled return and see if I need to do anything for the buyer?', 'Hello, thanks for the details. Go to Orders, then Manage Returns, and switch to seller-fulfilled. Look up the order and check for pending actions in the return details.'],
  ['R08', 'listing', 'Main image flagged on a suppressed listing', 'My product is search suppressed after a main image update. How do I fix the listing?', 'Hi there, thanks for reaching out. Locate the product in the inventory dashboard and check the reason. If it flags the main image, replace that image with a compliant version.'],
  ['R09', 'listing', 'Listing stopped appearing in search', 'The SKU exists but the product is hidden from search. Where can I see which attributes are missing?', 'Hello, thanks for the details. Find the suppressed SKU in Manage All Inventory and open its remediation steps to see which field needs attention.'],
  ['R10', 'account', 'Documents needed for identity verification', 'I reached identity verification during registration. What should I upload?', 'Hi there, thanks for reaching out. Keep the requested ID and proof of address ready and follow the upload prompts inside your registration flow.'],
  ['R11', 'account', 'Where to submit registration documents', 'Where should I submit proof of address for my US seller account registration?', 'Hello, thanks for the details. Return to identity verification in the registration workflow and upload documents there. Follow the verification option displayed on the page.'],
  ['R12', 'coupons', 'Set up a coupon on a listing', 'I need to create a coupon and check the discount and budget before I publish.', 'Hi there, thanks for reaching out. Start a new coupon from the Advertising menu, select your product, and review the costs and budget during setup.'],
  ['R13', 'coupons', 'Review coupon budget before submitting', 'Can I see the budget and coupon costs in Seller Central before going live?', 'Hello, thanks for the details. Open the coupon setup flow and review the campaign costs and budget before you submit.'],
].map(([id, topic, title, message, reply]) => ({ id, topic, title, message, reply }));
