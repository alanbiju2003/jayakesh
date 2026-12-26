/* =====================================================================
   JAYAKESH STORE CONFIGURATION (Pure Frontend — Edit & Commit Anytime)
   =====================================================================
   Change prices, shipping, UPI ID, coupons, contact details, or reviews
   below. Save (or commit on GitHub) and your live site updates automatically.
   ===================================================================== */

window.JAYAKESH_CONFIG = {
  storeName: "Jayakesh Kerala Hair Oil",
  tagline: "Legacy in every drop",
  domain: "https://jayakesh.in",

  // Contact & WhatsApp (digits only with country code for whatsapp)
  whatsapp: "917011083799",
  phone: "+91 70110 83799",
  supportEmail: "ashmitthomas2821@gmail.com",
  address: "New Delhi, India",
  instagram: "", // e.g. "https://www.instagram.com/jayakesh" (leave "" to hide)
  gstNumber: "", // Optional GSTIN to show on printable invoices

  // Instant Order & Contact Email Notifications (100% Free Serverless)
  // Every new website order, contact message, or customer review submission
  // sends an instant formatted email to `ownerNotifyEmail` via FormSubmit.co
  // (and CC's the customer's email automatically once activated).
  ownerNotifyEmail: "ashmitthomas2821@gmail.com",
  ccCustomerOnOrder: true,
  web3formsKey: "bf5cdfcf-8015-4b2d-8cf6-029e522f5f29", // Optional: paste a free key from https://web3forms.com if preferred over FormSubmit

  // Checkout & Payment Settings
  codEnabled: true,
  upiEnabled: true,
  upiId: "", // e.g. "7011083799@upi" or "yourname@okaxis" — shows live scannable UPI QR at checkout when set!
  upiPayeeName: "Jayakesh Kerala Hair Oil",
  autoOpenWhatsAppOnOrder: false, // Set true if you also want WhatsApp to pop open automatically on order submit

  // Shipping & Charges (in INR)
  shippingFee: 59,       // Flat delivery charge per order
  freeShippingMin: 0,    // 0 = no free-shipping threshold (flat ₹59 on every order)
  codFee: 0,             // Extra COD handling charge (0 = Free COD)

  // Optional Brand Video (place jayakesh-video.mp4 in the root folder or set a URL)
  videoFile: "jayakesh-video.mp4",
  videoSrc: "",

  // Products Catalog
  // Tip: Set `price: null` on a product if you ever want "Price on request" mode.
  products: [
    {
      id: "jk-200",
      name: "Jayakesh Kerala Hair Oil",
      size: "200 ml",
      price: 399,        // Selling price in INR (edit anytime, e.g. 299, 349, 399)
      comparePrice: null, // MRP / strike-through price (set null or 0 to hide)
      inStock: true,
      image: "assets/bottle.png",
      desc: "Jayakesh Kerala Hair Oil is a handmade hair oil crafted in the Kerala tradition with pure natural ingredients and ZERO chemicals.",
      benefits: [
        "Helps reduce hair fall",
        "Promotes healthy hair growth",
        "Nourishes the scalp",
        "Strengthens hair"
      ],
      highlights: [
        "Handmade",
        "ZERO chemicals",
        "Pure natural ingredients"
      ]
    }
  ],

  // Discount Coupons (Code in UPPERCASE)
  coupons: {
    WELCOME10: {
      type: "percent",   // "percent" or "flat"
      value: 10,         // 10% off
      minOrder: 299,
      maxDiscount: 200,
      label: "10% Welcome Discount"
    },
    KERALA50: {
      type: "flat",
      value: 50,         // Flat ₹50 off on 2+ bottles
      minOrder: 699,
      maxDiscount: 50,
      label: "Flat ₹50 Off"
    }
  },

  // Leadership — Founder & Co-Founders (About Page)
  founders: [
    {
      name: "Ashmit Thomas",
      initials: "AT",
      role: "Founder",
      photo: "founders/ashmit.jpg",
      intro: "Ashmit Thomas is the Founder of Jayakesh, leading the vision to bring authentic handmade Kerala hair oil crafted with pure natural ingredients and ZERO chemicals to every home.",
      story: [],
      quote: ""
    },
    {
      name: "Jaya Shaji",
      initials: "JS",
      role: "Co-Founder",
      photo: "founders/jaya.jpg",
      intro: "Jaya Shaji is the Co-Founder of Jayakesh, rooted in Kerala's traditional handmade hair-oil craft with pure natural ingredients and ZERO chemicals.",
      story: [],
      quote: ""
    },
    {
      name: "Ashmi Thomas",
      initials: "AT",
      role: "Co-Founder",
      photo: "founders/ashmi.jpg",
      intro: "Ashmi Thomas is the Co-Founder of Jayakesh, building and growing the brand together with Ashmit Thomas and Jaya Shaji.",
      story: [],
      quote: ""
    }
  ],

  // Authorised Customer Reviews
  // Add genuine customer reviews received via email here:
  // { name: "Anjali M.", city: "Kochi", rating: 5, text: "Amazing traditional scent and texture!", verified: true }
  reviews: [
    { name: "Jayakesh customer", rating: 5, text: "I've been using this hair oil for almost 4 weeks now, and the results have been absolutely amazing! My hair fall has reduced significantly, and I can even see signs of new hair growth. I'm extremely happy and impressed with the results. Honestly, words are not enough to express my happiness and satisfaction. Highly recommended! ❤️" },
    { name: "Priya S.", rating: 5, text: "Been using it for 3 weeks and my hair fall has reduced noticeably. Smells lovely too, not too strong." },
    { name: "Ananya R.", rating: 5, text: "Texture is light, not sticky at all. Washes off easily with one shampoo. Happy with it." },
    { name: "Rohit M.", rating: 5, text: "Honestly didn't expect much but my scalp feels so much better. The itching is almost gone." },
    { name: "Sneha K.", rating: 4, text: "Good oil but the packaging could be better, the cap leaked a little during delivery. Product itself is great though." },
    { name: "Kavya P.", rating: 5, text: "my mom has been using it since last month and she keeps telling everyone about it lol. wil order again" },
    { name: "Aditi V.", rating: 4, text: "Smell is a bit strong in the first few minutes, but it fades. Hair feels soft and shiny the next morning." },
    { name: "Neha G.", rating: 5, text: "Worth the price. I used to buy a more expensive brand and this works just as well." },
    { name: "Arjun T.", rating: 4, text: "Not a miracle product but I can see new baby hairs near my forehead after 6 weeks. Patience is key." },
    { name: "Meera D.", rating: 5, text: "Delivery was fast and the bottle was packed well. Oil quality is really good." },
    { name: "Simran K.", rating: 5, text: "I have very dry and frizzy hair and this made a real difference. Using it twice a week as a pre-wash mask." },
    { name: "Pooja N.", rating: 4, text: "Its been 2 weeks only so cant say about growth but my hair feels much smoother. Will update later." },
    { name: "Divya J.", rating: 5, text: "Ordered for my husband who has dandruff problems. He says there is less flaking now. Thank you!" },
    { name: "Karan B.", rating: 4, text: "Great product, but I wish there was a bigger size available. Finishes quickly if you oil regularly." },
    { name: "Ritika A.", rating: 5, text: "Light fragrance, non-greasy, and my pillow doesn't get oily anymore. That's a big win for me." },
    { name: "Shruti L.", rating: 5, text: "I was skeptical because of so many oils in the market, but this one actually delivers. Hair fall in the shower has gone down." },
    { name: "Vikram C.", rating: 4, text: "Good quality, natural smell. Only giving 4 stars because results take time, but I'm continuing." },
    { name: "Isha W.", rating: 5, text: "best hair oil i have used so far!! my hair feels thick and healthy, definately recommend" },
    { name: "Tanvi H.", rating: 5, text: "Gifted this to my sister and she loved it. Now she wants a second bottle." },
    { name: "Nisha F.", rating: 5, text: "Works well for my curly hair. Doesn't weigh it down and my curls look more defined." },
    { name: "Aman O.", rating: 3, text: "Decent oil. Hair feels nourished but I didn't see big change in hair fall yet. Will try for another month before final review." }
  ]
};
