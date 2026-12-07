/*
 ============================================================================
   HOW TO ADD SOMETHING TO THE CHRISTMAS LIST   (no coding needed!)
 ============================================================================

   Every item on the website comes from THIS file. Each item is ONE line:

     { category: "Tools", name: "Knipex Screwdriver Set", link: "https://..." },

   TO ADD AN ITEM
   1. On the GitHub website, open this file (items.js) and click the
      pencil icon ("Edit this file") in the top-right of the file.
   2. Scroll down to the category you want (TOOLS, HOME, NEEDS, FOOD or FUN).
   3. Copy any one item line from that section and paste it on a new line
      right below it.
   4. Change the words INSIDE the quote marks:
        category  ->  must be one of:  Tools, Home, Needs, Food, Fun
        name      ->  what the item is called (what people will see)
        link      ->  the full web address of the product page
                      (copy it from your browser's address bar; it should
                      start with https://)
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

];
