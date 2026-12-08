/*
 ============================================================================
   HOW TO ADD SOMETHING TO THE CHRISTMAS LIST   (no coding needed!)
 ============================================================================

   Every item on the website comes from THIS file. Each item is ONE line:

     { category: "Tools", name: "Knipex Screwdriver Set", link: "https://..." },

   TO ADD AN ITEM
   1. On the GitHub website, open this file (items.js) and click the
      pencil icon ("Edit this file") in the top-right of the file.
   2. Scroll down to the category you want (TOOLS, HOME, NEEDS, FOOD, FUN
      or MY LOVE).
   3. Copy any one item line from that section and paste it on a new line
      right below it.
   4. Change the words INSIDE the quote marks:
        category  ->  must be one of:  Tools, Home, Needs, Food, Fun, My Love
        name      ->  what the item is called (what people will see)
        link      ->  the full web address of the product page
                      (copy it from your browser's address bar; it should
                      start with https://)
        price     ->  OPTIONAL. Add  , price: "$25"  before the closing }
                      to show a price (see the MY LOVE items for examples).
   5. Click the green "Commit changes..." button, then "Commit changes" again.
      The website updates by itself in a minute or two.

   TO REMOVE AN ITEM:  delete its whole line.
   TO REORDER ITEMS:   move the lines. The website shows them in this order.

   THE 3 RULES (if you break one, the site shows an "items.js has a typo"
   message until it's fixed):
     - Keep the double quote marks " " around each value.
     - Keep the comma at the very end of every item line.
     - Don't type a double quote mark " inside a name. (Apostrophes ' are fine.)
 ============================================================================
*/

var ITEMS = [

  // ----------------------------- TOOLS -----------------------------
  { category: "Tools", name: "Knipex Screwdriver Set", link: "https://www.amazon.com/dp/B015NL1Y5A?lv=shuf&smid=ATVPDKIKX0DER&th=1gp&tag=mikmak3-us02901-20&channelId=1&plpRedirect=mhFallback" },
  { category: "Tools", name: "Allen Wrench T-Handle", link: "https://www.amazon.com/Bondhus-33034-T-handles-Graduated-Lengths/dp/B000E7ZQ6W/ref=sr_1_8?crid=23GE03LSCV0R9&dib=eyJ2IjoiMSJ9.YAD_sIVSS3ZmgcmafahR_-YWqlQ2ZDsm8TrT0c1sPs76Cha5wnDx3n_sOOzP4rE5cslQ19lkdA3WnSLDZNrS3pBhCsXPfxUNuLLQ8YemcAnQVfHse9khxOGYdnjDvq5cOai85kMxIFSbKYnIMlwDkK1oGdTHmQ3IIGxmsYkwczYSP9kHI5ql7ghrWqvj9EapeV65ICRp8EAVEu3d_xIEdBBp1vVD7N_bcGkd08cJK4FsFY-BOS4nJYrpoCk7bWEXgIruAsgDANTEWVVTDaDT6FNdneqGq76rtry_486KQuE.kWxMacWQ1r_w1XQkPT1NuTnxlh9rhUsx9f5aIulM0FI&dib_tag=se&keywords=bondhus+allen+wrench+set+T&qid=1796681067&sprefix=bondhus+allen+wrench+set+t%2Caps%2C273&sr=8-8" },
  { category: "Tools", name: "Needle-Nose Pliers", link: "https://a.co/d/052LIrug" },
  { category: "Tools", name: "Voltage Tester", link: "https://www.lowes.com/pd/Klein-Tools-Dual-Range-Non-Contact-Voltage-Tester-12-1000V-AC/5014305525" },
  { category: "Tools", name: "Tap and Die", link: "https://a.co/d/04uFKa0d" },

  // ----------------------------- HOME ------------------------------
  { category: "Home", name: "Security Camera (Outdoor)", link: "https://www.amcrest.com/products/prohd-5mp-outdoor-security-ip-turret-poe-camera-2-8mm-lens-103-fov-ip67-weatherproof-black-ip5m-t1179eb-28mm-2?_pos=1&_sid=b9bfeca8d&_ss=r" },
  { category: "Home", name: "Security Camera (Indoor)", link: "https://www.cctvsecuritypros.com/security-cameras-for-business-home/by-security-camera-technology/b-stock/copy-of-csp-ipad8-v3-blue-line-4k-infrared-vandal-dome-with-adjustable-lens-ip-camera-bs906/?searchuuid=5f7d9ec1-f887-4643-9459-6f435754f4a4&search_query=Amcrest+IP5M-D1188EW-AI-V3" },
  { category: "Home", name: "2x4's (20 of them)", link: "https://www.menards.com/main/building-materials/lumber-boards/dimensional-lumber/2-x-4-pre-cut-stud-construction-framing-lumber/1021400/p-1444422171358-c-13125.htm" },
  { category: "Home", name: "4x8 OSB", link: "https://www.menards.com/main/building-materials/panel-products/osb-sheathing/1-2-x-4-x-8-osb/1242809-2/p-1444422395209-c-13330.htm" },
  { category: "Home", name: "Snow Shovel", link: "https://a.co/d/006Ry3Rq" },
  { category: "Home", name: "1x8 Board", link: "https://www.menards.com/main/building-materials/lumber-boards/boards/1-x-8-quality-pine-board/1033652/p-1444422222020-c-13115.htm" },

  // ----------------------------- NEEDS -----------------------------
  { category: "Needs", name: "Wool Bottom Layer", link: "https://www.amazon.com/Merino-Layer-Thermals-Large-190-Heather/dp/B0C9QD6K5J/ref=sr_1_10?sr=8-10&psc=1" },
  { category: "Needs", name: "Heated Socks", link: "https://www.amazon.com/Upgraded-Rechargeable-Electric-Washable-Outdoor/dp/B0H263TZDM/ref=sr_1_5?crid=115FKE4WSFM1R&dib=eyJ2IjoiMSJ9.0G6O6SCsS7oBBDWYPAGXJfkBGR_vNMso96n06tHTaXlTyqjR94vSG3t4hZzTy9ZAo4F4agJvpGAx-hYUO8QDBZEv7Ybdhe6eA9Eo3GUjBOfr5NutewasZaNLCt9KchEH9Ut20Zg1fwaoU4rhmT25v0UmMn2V7SXWVaXbl53nRInkQhYGBkBLarkTU8EF2DSQHyExsjzZzffkJAcCjqwFAdy4IIrEOYT74xvGgDn6Y_bB4Lf95GI1Bqo7p0n7RxcRdnqFGWEJ2nBjCbcbhjHuAATqzwJ_PNRQgHyzXJX3EiM._1RaXMEnKTTt6h_ScSgqFUyHeMJg9vntZCjlqTYAQro&dib_tag=se&keywords=heated%2Bsocks&qid=1796683471&sprefix=heated%2Bsocks%2Caps%2C306&sr=8-5&th=1" },
  { category: "Needs", name: "Face Shield", link: "https://www.amazon.com/ROXUN-Balaclava-Protection-Lightweight-Motorcycle/dp/B0DCG26655/ref=sr_1_7?sr=8-7&psc=1" },
  { category: "Needs", name: "Wool Gloves", link: "https://www.amazon.com/TRENDOUX-100-Merino-Gloves-Adults/dp/B0FP5C3V3G/ref=sr_1_5?sr=8-5&psc=1" },
  { category: "Needs", name: "Wool Socks", link: "https://www.amazon.com/Niorasen-Merino-Hiking-Thermal-Seamless/dp/B0D6RT162M/ref=sr_1_5?crid=3E37RITSCHEED&dib=eyJ2IjoiMSJ9.cZICUCxzw3oEhCZAHgZLQNhIrj_oZi1IE10slsc6L9Tb0yuypBA9v8P8ZiXhFma2RUw9-Wt6hCIL0f77IUknypAaBdc6bG90nNsP8vQlGBSfilKoURrZKnubS10lvfh2rcIQQ3n2zXpMwZ2LPTEmNpZsZfX5j07ubZls_jWNtI3N2TUeT9PMouSCx2awoBnd-n1D4GYuRyr4p6sF69vch9QWFDLjIdkG2XN870ARyCrJXZRFISdruFaRMQYJwBvPEAANJE-VH7OOZiN731Fx-Ydea58XvQ-LtXloE2_S7-Y.c5yQ8IH1tiLf3JzCKu9dlPKjvuCgQjRVRpl1bUOLcgw&dib_tag=se&keywords=wool%2Bsocks&qid=1796683679&sprefix=wool%2Bsocks%2Caps%2C268&sr=8-5&th=1&psc=1" },

  // ----------------------------- FOOD ------------------------------
  { category: "Food", name: "Taco Bell Gift Card", link: "https://tacobell.gift.solutions/design-choice/tacobell" },
  { category: "Food", name: "McDonald's Gift Card", link: "https://mcdonalds.thegiftcardshop.com/catalog" },
  { category: "Food", name: "Steak 'n Shake Gift Card", link: "https://www.steaknshake.com/gift-card/" },
  { category: "Food", name: "Culver's Gift Card", link: "https://culvers.gift.solutions/design-choice/culvers?cardFormat=digital" },

  // ------------------------------ FUN ------------------------------
  { category: "Fun", name: "Golf Course #1 (Crawfordsville Tee Time)", link: "https://www.crawfordsvillegolf.com/book-a-tee-time/" },
  { category: "Fun", name: "Golf Course #2 (Tee Time)", link: "https://apimanager-cc20.clubcaddie.com/webapi/view/dagdabab/slots?date=12%2F07%2F2026&player=1&ratetype=any&Interaction=e24c91abbb604b1f376c43c056298672" },
  { category: "Fun", name: "Golf Course #3 (Gift Card)", link: "https://foreupsoftware.com/index.php/booking/22614#/store/giftcards" },
  { category: "Fun", name: "65 Degree Chipping Wedge", link: "https://www.ebay.com/shop/65-degree-wedges?_nkw=65+degree+wedges&rt=nc&LH_BIN=1&Shaft%2520Material=Steel" },
  { category: "Fun", name: "60 Degree Chipping Wedge", link: "https://www.ebay.com/sch/i.html?_nkw=60+degree+wedges&_sacat=0&_from=R40&LH_BIN=1&Shaft%2520Material=Steel" },
  { category: "Fun", name: "58 Degree Wedges", link: "https://www.ebay.com/sch/i.html?_nkw=58+degree+wedges&_sacat=0&_from=R40&_trksid=p2334524.m570.l1313&_odkw=60+degree+wedges&_osacat=0&LH_BIN=1&Shaft%2520Material=Steel" },
  { category: "Fun", name: "Golf Balls #1 (Titleist Pro V1)", link: "https://www.amazon.com/Titleist-Pro-V1-2025/dp/B0DPN7QZ9R/ref=sr_1_1?dib=eyJ2IjoiMSJ9.ZasK06Kz5BdqL01AT50rcc16x8hTuavZQ1xIaxa8VD28NOtRbu6E2DSLueVej90wVpMKMzePhPoIYqriFMMldCrKj48AZpNc45XKuW8680cGge7MzAeRO0ihFJlmxFhl6VsrHRZkql-EmuoKBKMNa4Sm2eyHhtzqdhv5r9od2IiZJWq3h6AEBIFyeqww_xYJzYhq3OunmHAi-duLCuJXz07nzCDODpsV2-oj0iLgPfwv51YlKS4nf5x2ZpWyl31WQ5HSHyiTAiDq18l0yrkW0MVLJtKh0lTIz01k9nPozMs.CFIoE0HwsgN8MgH9LFCNpk2inYGjdRxPoYgy3wikvIo&dib_tag=se&keywords=titleist%2Bgolf%2Bballs%2Bpro%2Bv%2B1&qid=1796684575&sr=8-1&th=1" },
  { category: "Fun", name: "Golf Balls #2 (Kirkland)", link: "https://www.amazon.com/Kirkland-Signature-Three-Piece-Performance-Urethane/dp/B0C8LKRDDQ/ref=sr_1_3?crid=K98Y9CJLMK7M&dib=eyJ2IjoiMSJ9.qlrgYeBEXfEp8Op_j3mym8DXl7C67Yr2lzLtqZA0Kw3Y3iLVj2TsGf7XgC2Ef1vZNQAxZoLSRT1RGsMXfM3mijilX-QccUzYm6-j4ZfuvHBj2-5jHpAMlvTDk40pPbEbx5DzBE8_ZsY3D4GUfDK75Z5cGSE1wfO4O53h3c_rXhQ_o90ngse9vLOTPGWSfMu062sq4pFnFnlOZEFGN6lzJAyTEHeQCu8eRZmTmzXWWOhy9gGLtUjTR_K_8N-cML4wYI7507l_ne9ivpYiGUJa6TG_RLHHDhcpEped_ER_OCU.CS6T8U29IPtV81ubKUXvnwefH7TyOuiDdyDUMRVTRoo&dib_tag=se&keywords=kirkland%2Bsignature%2Bgolf%2Bballs&qid=1796684611&sprefix=kirkland%2Bsiga%2Caps%2C294&sr=8-3&th=1" },
  { category: "Fun", name: "V-Bucks", link: "https://store.epicgames.com/discover/v-bucks?lang=en-US" },
  { category: "Fun", name: "Raspberry Pi M.2 HAT", link: "https://vilros.com/products/raspberry-pi-m-2-hat-for-raspberry-pi-5?src=raspberrypi&variant=40931912122462" },
  { category: "Fun", name: "Raspberry Pi SSD", link: "https://www.raspberrypi.com/products/ssd/" },

  // ---------------------------- MY LOVE ----------------------------
  { category: "My Love", name: "Blueberry Pants", link: "https://thebeachclubshop.com/products/blueberry-pants?variant=50644183384257", price: "$60" },
  { category: "My Love", name: "Woodhouse Spa (Raleigh, NC)", link: "https://locations.woodhousespas.com/north-carolina/raleigh/4204-six-forks-rd/", price: "$100" },
  { category: "My Love", name: "Momcozy BumpEase Maternity Belly Band", link: "https://momcozy.com/products/momcozy-bellyembrace-maternity-belly-band?variant=46973892001990&utm_source=google&utm_source=google&utm_medium=cpc&utm_medium=cpc&utm_campaign=Multifeeds-2.18-US&utm_campaign=cn%3AGary-Sale-Pla-US-%E6%9C%8D%E7%BA%BA%E5%93%81%E7%BA%BF-%E6%89%98%E8%85%B9%E5%B8%A6YB001-20261029-%E6%8E%92%E9%99%A4-BFCM2026%7Ccid%3A24414804184&utm_content=BumpEase+-+Momcozy+Ergonest+Maternity+Belly+Band&utm_content=l2%3A%7Cnet%3Ag%7Cpl%3A%7Cagid%3A202525361478%7Cassetgid%3A&utm_term=l3%3A%7Ckw%3A%7Cmt%3A%7Ccrid%3A829861376824&utm_id=cid%3A24414804184%7Csrcid%3A%7Bsourceid%7D%7Cpid%3Ashopify_USA_8239681470662_43883330633926%7Ctgid%3Apla-2371224091383&ot_source=google&ot_medium=paidads&ot_cam=24414804184&ot_grp=202525361478&ot_ad=829861376824&ot_asset_grp=&gad_source=1&gad_campaignid=24414804184&gbraid=0AAAAABRAzw3Mk8SNgzty9D1m3vpygWYiD&gclid=Cj0KCQiA8OrXBhDEARIsAECtlx7e1ozmIGrMdEWlmvzBpTPuKDDWDxJ8lg7Te7zIzvOEt8WHNWl_JtgaAvVVEALw_wcB", price: "$59.99" },
  { category: "My Love", name: "Baggu Medium Nylon Crescent Bag", link: "https://baggu.com/products/medium-nylon-crescent-bag-wild-plum", price: "$56" },
  { category: "My Love", name: "Aerie Sunday Soft Plush Wide Leg Pant", link: "https://www.ae.com/us/en/p/aerie/bottoms/pants/aerie-sunday-soft-plush-wide-leg-pant/0701_8941_169", price: "$35" },
  { category: "My Love", name: "Blueberry Long Sleeve", link: "https://thebeachclubshop.com/collections/the-autumn-edit/products/blueberry-long-sleeve-tee?variant=50643805208769", price: "$55" },
  { category: "My Love", name: "Aerie Gift Card", link: "https://www.amazon.com/Aerie-Gift-Card-50/dp/B08DQLG2JB/ref=sr_1_32?sr=8-32", price: "$50" },
  { category: "My Love", name: "Robe Fruit", link: "https://djerfavenue.com/en-us/robe-fruit/", price: "$155" },
  { category: "My Love", name: "Acadian Pregnancy Pillow Cover", link: "https://wildbird.co/products/acadian-pregnancy-pillow-cover", price: "$48" },
  { category: "My Love", name: "Aerie Sunday Soft Plush Crew Sweater", link: "https://www.ae.com/us/en/p/aerie/tops/sweaters-cardigans/aerie-sunday-soft-plush-crew-sweater/0745_4187_169", price: "$59.95" },
  { category: "My Love", name: "Blue Mother Crewneck", link: "https://thebeachclubshop.com/products/mother-boxy-crewneck?_pos=1&_sid=c68362734&_ss=r", price: "$54" },
  { category: "My Love", name: "Starbucks Gift Card", link: "https://www.amazon.com/dp/B0FFTG651K", price: "$50" },
  { category: "My Love", name: "Me Parfum Gift Set", link: "https://www.ulta.com/p/me-parfum-gift-set-pimprod2062457?sku=2661997" },
  { category: "My Love", name: "SKIMS Maternity Nursing Scoop Bralette (Soot)", link: "https://skims.com/products/cotton-jersey-maternity-nursing-scoop-bralette-soot?variant=47895605018977&wpsrc=Google%20AdWords&wpcid=22988025337&wpscid=186483609962&wpcrid=772541311561&wpkwid=pla-1185041286166&wpkwn=&wpkmatch=&wpsnetn=g&utm_campaign=US_PLA_NonBrand_Bras_XX&utm_source=google&utm_content=Shopping%20-%20NonBrand%20-%20Bras&utm_term=&utm_medium=cpc&gad_source=1&gad_campaignid=22988025337&gbraid=0AAAAABXxPQJ6x6pfw32drrxFefM51BJoh&gclid=Cj0KCQiA8OrXBhDEARIsAECtlx5uQdTD6U521c9TwEgz7r0HIGSSrponWRB0B56Z17M6_CxBoGvDJNAaApdMEALw_wcB", price: "$32" },
  { category: "My Love", name: "MOMANDA Maternity Leggings (Black, Medium)", link: "https://www.amazon.com/dp/B0G13KNWHC?tag=giftful04-20&linkCode=ogi&th=1&psc=1", price: "$32" },
  { category: "My Love", name: "Dainty Mama Necklace (Caitlyn Minimalist)", link: "https://www.etsy.com/listing/880526189/dainty-mama-necklace-by-caitlyn?ls=s&ga_order=most_relevant&ga_search_type=all&ga_view_type=gallery&ga_search_query=mama+necklace+gold&ref=sr_gallery-1-1&organic_search_click=1&pro=1&frs=1&bes=1&sts=1&content_source=2006f2ba-c64a-4fe4-a85c-967aaaa19d46%253ALTb722f40546f21c938338a4d78697085c19ec2b0f&logging_key=2006f2ba-c64a-4fe4-a85c-967aaaa19d46%3ALTb722f40546f21c938338a4d78697085c19ec2b0f", price: "$30.10" },
  { category: "My Love", name: "UGG Tasman II Slippers (Chestnut, Size 11)", link: "https://www.ugg.com/women-slippers/tasman-ii/1174470.html?dwvar_1174470_color=MNL&dwvar_1174470_size=8", price: "$89.99" },
  { category: "My Love", name: "Rhode Peptide Eye Prep", link: "https://www.rhodeskin.com/products/peptide-eye-prep-r-icon", price: "$25" },
  { category: "My Love", name: "Fresh Tan Medium Roast Coffee", link: "https://natscafe.shop/products/fresh-tan-medium-roast", price: "$25" },
  { category: "My Love", name: "Her full Giftful wishlist (shows what's already been bought)", link: "https://giftful.com/wishlists/8zkK1T4B8q6Js5d4tIgj" },

];
