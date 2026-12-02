import React, { useState, useMemo, useEffect } from 'react';
import {
  ShoppingBag, Bell, Search, MapPin, Globe, Check, X, Plus, Minus,
  ChevronRight, ChevronLeft, Truck, Car, Wrench, HelpCircle, User,
  Package, ClipboardList, ShieldCheck, Store, AlertCircle, CheckCircle2,
  Lock, Sparkles, Droplets
} from 'lucide-react';

// ============================================================================
// 1. COMPLETE TRILINGUAL TRANSLATION DICTIONARY (ENGLISH, TAGALOG, BISAYA)
//    Written in plain, warm, everyday words for ordinary Filipino families
// ============================================================================
const TRANSLATIONS = {
  en: {
    appName: "eZBai",
    subtitle: "Online Order",
    langName: "English",
    languagePrompt: "Language:",
    chooseLanguage: "Choose your language",
    roleCustomer: "Buyer",
    roleSupplier: "Supplier",
    roleAdmin: "Admin",
    // Login & Persistent Session
    loginScreenTitle: "Welcome to eZBai",
    loginScreenSub: "Sign in once or register to get your permanent Unique ID. Your account stays remembered next time you open the app.",
    tabSignIn: "Sign In",
    tabRegister: "Register / Get ID",
    loginIdentifierLabel: "Your Unique ID, Cellphone, or Messenger",
    loginIdentifierPlaceholder: "e.g. EZC-000001, 0917-452-8810, or m.me/juan",
    pinLabel: "Your Secret PIN / Password*",
    pinPlaceholder: "Enter your secret PIN or password",
    createPinLabel: "Create a Secret PIN / Password (min. 4 chars)*",
    createPinPlaceholder: "e.g. 1234",
    signInBtn: "Sign In to My Account",
    invalidLoginError: "Wrong ID/Phone/Messenger or PIN. Please try again or Register.",
    logoutBtn: "Log Out",
    privacyBanner: "Private & PIN-Protected: Only you can open your account. Only Admin can manage all records.",
    // Registration & Subscription
    registerBuyerTab: "Buyer Sign Up",
    registerSupplierTab: "Supplier Sign Up",
    fullNameLabel: "Your Full Name*",
    businessNameLabel: "Store / Business Name*",
    contactMethodLabel: "Sign Up Using*",
    methodPhone: "Cellphone Number",
    methodMessenger: "Messenger Account",
    phoneOrMessengerPlaceholder: "e.g. 0917-123-4567 or m.me/juan.delacruz",
    createAccountBtn: "Create My Account & Get ID",
    loggedInAs: "Welcome",
    // Navigation
    navMarket: "Shop",
    navRides: "Book a Ride",
    navHelp: "Help & Bills",
    navOrders: "My Orders",
    navAccount: "Account",
    navSupDash: "Supplier Home",
    navSupProducts: "My Listings",
    navSupOrders: "Orders to Pack",
    navAdmOrders: "Orders",
    navAdmCatalog: "Catalog",
    navAdmServices: "Rides & Help",
    navAdmUsers: "Directory",
    navAdmAlerts: "Alerts",
    // Location & Header
    city: "City",
    subdivision: "Subdivision",
    locationWarningTitle: "Empty Your Shopping Bag?",
    locationWarningMsg:
      "You already have items in your bag from another subdivision. If you switch subdivisions now, your current bag will be cleared.",
    confirmClearBag: "Clear Bag & Switch",
    cancel: "Cancel",
    promoBannerTitle: "Lumina – Taguibo Admin-Only Delivery!",
    promoBannerSub:
      "Order from different Suppliers in one basket. eZBai Admin collects and delivers using Admin's own transport straight to your Phase, Block & Lot.",
    searchPlaceholder: "Search eggs, rice, fish, pork, water, services...",
    allCategories: "All Items",
    catConsumables: "Food & Home",
    catServices: "Bills & Errands",
    // Availability & Badges
    statusAvailable: "Available",
    statusComingSoon: "Coming Soon",
    statusOutOfStock: "Out of Stock",
    statusNotAvailable: "Hidden",
    statusPending: "Waiting Approval",
    startingAt: "Starts at",
    tapToChoose: "Choose",
    soldBy: "Supplier",
    selectVariation: "Choose Size, Weight, Part, or Pack",
    unitLabel: "Sold per",
    minOrderLabel: "Minimum order",
    addToCart: "Add to Bag",
    cannotOrderComingSoon: "Coming Soon – Not yet open for orders",
    cannotOrderOutOfStock: "Out of Stock – Not available right now",
    variableWeightNote:
      "By-weight item (fish/meat): Price shown is an estimate. Admin will weigh your item and confirm the exact price before you pay.",
    addedToBagToast: "Added to your shopping bag!",
    // Shopping Bag & Checkout
    shoppingBag: "Your Shopping Bag",
    emptyBagTitle: "Your bag is empty",
    emptyBagSub:
      "Look around the shop in your subdivision and tap any item to add it here.",
    browseMarket: "Go Back to Shop",
    groupedBySupplier: "Grouped by Supplier • Delivered by eZBai Admin Transport",
    adminTransportBadge: "Delivery by eZBai Admin Only (Own Transport)",
    itemsSubtotal: "Items Total",
    deliveryFee: "Admin Transport Delivery Fee",
    totalAmount: "Total to Pay",
    proceedCheckout: "Continue to Checkout",
    checkoutTitle: "Finish Your Order",
    deliveryDetails: "Where Should Admin Deliver?",
    customerName: "Your Full Name",
    contactNumber: "Cellphone Number or Messenger",
    phase: "Phase",
    block: "Block",
    lot: "Lot",
    landmark: "House Color / Landmark / Notes (Optional)",
    paymentMethod: "How Will You Pay eZBai Admin?",
    payCashExact: "Pay Admin on Delivery (Cash – Exact Amount)",
    payCashChange: "Pay Admin on Delivery (Cash – Need Change)",
    payGCash: "GCash Payment to eZBai Admin",
    exactAmountInstruction:
      "Please prepare this exact cash amount when eZBai Admin arrives:",
    cashGivenLabel: "How much cash will you hand over? (₱)",
    calculatedChange: "Change eZBai Admin will bring you:",
    insufficientCashError:
      "Your cash amount must be equal to or higher than the total.",
    gcashInstruction:
      "Send your payment to eZBai Official GCash: 0917-888-2026 (eZBai Admin), then type your GCash Reference Number below.",
    gcashRefLabel: "GCash Reference Number (13 digits)",
    gcashRefPlaceholder: "Type 13-digit ref no. here",
    placeCombinedOrder: "Submit Order to Admin",
    validationRequired:
      "Please enter your Phase, Block, Lot, and Cellphone/Messenger.",
    validationGCash: "Please enter a valid GCash reference number.",
    orderSuccessTitle: "Order Submitted to Admin!",
    // Order Statuses
    st_New: "New Order",
    st_Confirmed: "Confirmed",
    st_Preparing: "Being Prepared",
    st_ReadyForCollection: "Ready for Pickup",
    st_OutForDelivery: "Out for Delivery (Admin)",
    st_Delivered: "Delivered",
    st_PaymentCollected: "Payment Collected",
    st_Completed: "Completed",
    st_Pending: "Waiting",
    // Book a Ride (Bao-Bao / Tricycle)
    ridePageTitle: "Book a Ride (Bao-Bao / Tricycle)",
    ridePageSub: "Request a subdivision Bao-Bao or Tricycle ride for passengers and cargo.",
    vehicleTypeLabel: "Choose Vehicle",
    vehicleBaoBao: "Bao-Bao (Electric / Bajaj)",
    vehicleTricycle: "Tricycle",
    pickupLocation: "Pickup Location (Phase, Block, Lot)",
    destination: "Where You Are Going",
    dateAndTime: "Date & Time Needed",
    passengers: "How Many Passengers",
    cargoInfo: "Bags / Groceries / Boxes",
    submitRideBooking: "Book Bao-Bao / Tricycle Ride",
    rideSuccessMsg: "Ride booked! Your Reference No.:",
    // Community Help, Bills & Ask Admin
    helpPageTitle: "Water Bill, Errands & Ask Admin",
    helpPageSub: "Community assistance handled by eZBai Admin.",
    tabWaterBill: "Pay Water Bill",
    tabOtherServices: "Other Errands",
    tabInquiry: "Ask Admin",
    billAmount: "Water Bill Amount (₱)",
    dueDate: "Bill Due Date",
    convenienceFee: "Admin Service Fee",
    totalToCollect: "Total Cash to Collect",
    submitWaterBill: "Send Water Bill Request",
    serviceType: "What Errand Do You Need?",
    srvWaterRefill: "Water Gallon Refill Pickup & Delivery",
    srvPrinting: "Document Printing & Layout",
    srvErrand: "Subdivision Errand / Package Pickup",
    serviceDetails: "Write Details or Instructions",
    submitServiceReq: "Send Errand Request",
    inquirySubject: "Topic / Subject",
    inquiryMessage: "Write Your Question for eZBai Admin",
    submitInquiry: "Send Question to Admin",
    // Orders & History
    myOrdersTitle: "My Orders, Rides & Requests",
    filterOrders: "Orders",
    filterRides: "Rides",
    filterServices: "Help/Bills",
    filterInquiries: "Questions",
    weightConfirmedBadge: "Exact Weight Confirmed",
    weightEstimatedBadge: "Estimated Weight",
    gcashVerified: "GCash Checked",
    codCollected: "Cash Paid",
    // Account & Settings
    savedLanguageNote:
      "Your chosen language is saved to your account and stays the same even if you log in on another phone.",
    savedAddress: "Saved Home Address",
    // Supplier Portal
    approvedArea: "Approved Subdivision",
    activeProducts: "My Products & Services",
    assignedTasks: "Orders to Prepare",
    addNewProductBtn: "+ Post a Product",
    addNewServiceBtn: "+ Post a Service",
    newProductFormTitle: "Post a Product or Service",
    listingTypeLabel: "What Are You Posting?*",
    listingTypeProduct: "Product (Eggs, Rice, Fish, Goods)",
    listingTypeService: "Service (Printing, Repair, Errand, Care)",
    basicInfoSection: "1. Name & Details",
    productNameEn: "Name in English (Required)*",
    productNameTl: "Name in Tagalog (Optional)",
    productNameCeb: "Name in Bisaya (Optional)",
    productDescEn: "Short Description in English (Required)*",
    photosSection: "2. Photos",
    uploadPhotoBtn: "Upload Photo from Phone",
    orPickSamplePhoto: "Or tap a quick sample photo:",
    addExtraPhotoBtn: "+ Add Extra Photo",
    productUnitLabel: "Unit (e.g. Tray, Kg, Bottle, Service)",
    minOrderQtyLabel: "Minimum Order Quantity",
    sizesAndPricesSection: "3. Sizes, Weights, Parts, Packages & Prices",
    sizesHelperText:
      "Add every size, cut, weight, or service package with its price and starting stock.",
    optionNamePlaceholder: "Option name (e.g. Large - Full Tray / 10 Pages Print)",
    priceLabel: "Price (₱)",
    stockLabel: "Available Stock",
    isVariableWeight: "Needs weighing before payment (fish, pork, chicken)",
    addAnotherOptionBtn: "+ Add Another Size / Cut / Package",
    submitForApproval: "Submit to Admin for Approval",
    supplierRuleNotice:
      "Reminder: eZBai Admin reviews and approves every submitted product or service before buyers can order it. Admin handles all delivery and payment collection.",
    markPreparing: "Start Preparing",
    markReadyCollection: "Ready for Admin Pickup",
    updateStock: "Add +5 Stock",
    // Admin Control Center
    adminCenter: "Admin Control Center",
    urgentNewOrderBanner: "NEW ORDER ALERT! Tap to view & prepare:",
    pendingApprovals: "All Products & Services (Approve / Remove)",
    approveProduct: "Approve & Publish",
    rejectProduct: "Reject",
    removeListingBtn: "Remove Listing",
    confirmRemoveTitle: "Remove This Product or Service?",
    confirmRemoveMsg:
      "This will permanently delete the product or service from the catalog and buyer shop.",
    confirmRemoveYes: "Yes, Remove",
    listingRemovedToast: "Listing removed.",
    adminCollectionChecklist: "Admin Collection & Own-Transport Delivery Prep",
    itemCollectedCheck: "Collected from Supplier & Ready",
    markItemCollected: "Check Item Collected",
    markDeliveredAndPaidBtn: "Mark Delivered & Payment Collected",
    deliveryAddressLabel: "Deliver To",
    variationControls: "Set Availability for Each Option",
    advanceStatus: "Move Order to Next Step",
    confirmFinalWeight: "Save Exact Price (₱)",
    verifyGCashBtn: "Confirm GCash Paid",
    recordCODBtn: "Confirm Cash Collected",
    servicesHubTitle: "Rides, Water Bills & Inquiries",
    confirmBookingBtn: "Confirm Ride",
    completeServiceBtn: "Mark Done",
    replyInquiryBtn: "Mark Answered",
    alertTemplatesTitle: "Personalized Admin Alerts (3 Languages)",
    notificationsDrawerTitle: "Live Personalized Admin Alerts",
    markAllRead: "Mark all read",
    noNotifications: "No alerts right now.",
    searchUsersPlaceholder: "Search ID (EZC/EZS), name, or phone/Messenger...",
    suspendAccount: "Pause Account",
    activateAccount: "Activate",
    activeStatus: "Active"
  },
  tl: {
    appName: "eZBai",
    subtitle: "Online Order",
    langName: "Tagalog",
    languagePrompt: "Wika:",
    chooseLanguage: "Piliin ang iyong wika",
    roleCustomer: "Mamimili",
    roleSupplier: "Supplier",
    roleAdmin: "Admin",
    loginScreenTitle: "Maligayang Pagdating sa eZBai",
    loginScreenSub: "Mag-sign in nang isang beses o mag-register para makuha ang permanenteng Unique ID. Naka-save na ito sa susunod mong pagbukas.",
    tabSignIn: "Mag-Sign In",
    tabRegister: "Mag-Register / ID",
    loginIdentifierLabel: "Iyong Unique ID, Cellphone, o Messenger",
    loginIdentifierPlaceholder: "hal. EZC-000001, 0917-452-8810, o m.me/juan",
    pinLabel: "Iyong Sikretong PIN / Password*",
    pinPlaceholder: "Ilagay ang iyong PIN o password",
    createPinLabel: "Gumawa ng Sikretong PIN / Password (min. 4)*",
    createPinPlaceholder: "hal. 1234",
    signInBtn: "Pumasok sa Account Ko",
    invalidLoginError: "Mali ang ID/Cellphone o PIN. Subukan muli o mag-Register.",
    logoutBtn: "Mag-Log Out",
    privacyBanner: "Pribado at may PIN: Ikaw lang ang makakabukas ng account mo. Admin lang ang may access sa lahat.",
    registerBuyerTab: "Buyer Sign Up",
    registerSupplierTab: "Supplier Sign Up",
    fullNameLabel: "Buong Pangalan Mo*",
    businessNameLabel: "Pangalan ng Tindahan / Negosyo*",
    contactMethodLabel: "Gamitin sa Pag-register*",
    methodPhone: "Numero ng Cellphone",
    methodMessenger: "Messenger Account",
    phoneOrMessengerPlaceholder: "hal. 0917-123-4567 o m.me/juan.delacruz",
    createAccountBtn: "Gumawa ng Account at Kunin ang ID",
    loggedInAs: "Kumusta",
    navMarket: "Tindahan",
    navRides: "Book a Ride",
    navHelp: "Tulong/Bills",
    navOrders: "Mga Order",
    navAccount: "Account Ko",
    navSupDash: "Supplier Home",
    navSupProducts: "Mga Listahan",
    navSupOrders: "Ihahanda",
    navAdmOrders: "Mga Order",
    navAdmCatalog: "Paninda/Serbisyo",
    navAdmServices: "Sakay/Tulong",
    navAdmUsers: "Mga Miyembro",
    navAdmAlerts: "Abiso",
    city: "Lungsod",
    subdivision: "Subdibisyon",
    locationWarningTitle: "Burahin ang Laman ng Shopping Bag?",
    locationWarningMsg:
      "May laman na ang iyong bag mula sa ibang subdibisyon. Mabubura ang laman nito kung lilipat ka ng subdibisyon.",
    confirmClearBag: "Burahin at Lumipat",
    cancel: "Huwag Muna",
    promoBannerTitle: "Delivery ng eZBai Admin (Sariling Sasakyan)!",
    promoBannerSub:
      "Bumili sa iba't ibang Supplier sa iisang bag. Kinokolekta at inihahatid ng eZBai Admin gamit ang sariling sasakyan diretso sa iyong Phase, Block at Lot.",
    searchPlaceholder: "Maghanap ng itlog, bigas, isda, baboy, tubig, serbisyo...",
    allCategories: "Lahat",
    catConsumables: "Pagkain at Gamit",
    catServices: "Bayad-Tubig at Pasuyo",
    statusAvailable: "Mabibili Na",
    statusComingSoon: "Malapit Na",
    statusOutOfStock: "Ubos Na",
    statusNotAvailable: "Nakatago",
    statusPending: "Naghihintay ng Approval",
    startingAt: "Mula",
    tapToChoose: "Piliin",
    soldBy: "Supplier",
    selectVariation: "Piliin ang Laki, Timbang, Hiwa, o Balot",
    unitLabel: "Benta per",
    minOrderLabel: "Pinakamababang order",
    addToCart: "Ilagay sa Bag",
    cannotOrderComingSoon: "Malapit Na – Hindi pa maaaring i-order",
    cannotOrderOutOfStock: "Ubos Na – Wala pang stock ngayon",
    variableWeightNote:
      "De-timbang na paninda (isda/karne): Tantya pa lang ang presyong nakikita. Titimbangin muna ito ng Admin bago ka magbayad.",
    addedToBagToast: "Nailagay na sa iyong shopping bag!",
    shoppingBag: "Iyong Shopping Bag",
    emptyBagTitle: "Walang laman ang iyong bag",
    emptyBagSub:
      "Tumingin ng mga paninda sa iyong subdibisyon at pindutin ang gusto mong bilhin.",
    browseMarket: "Bumalik sa Tindahan",
    groupedBySupplier: "Pinagsama ayon sa Supplier • Hatid ng eZBai Admin",
    adminTransportBadge: "Hatid ng eZBai Admin Lamang (Sariling Sasakyan)",
    itemsSubtotal: "Halaga ng mga Paninda",
    deliveryFee: "Bayad sa Admin Delivery",
    totalAmount: "Kabuuang Babayaran",
    proceedCheckout: "Mag-Checkout Na",
    checkoutTitle: "Tapusin ang Iyong Order",
    deliveryDetails: "Saan Ihahatid ng Admin?",
    customerName: "Buong Pangalan Mo",
    contactNumber: "Cellphone Number o Messenger",
    phase: "Phase",
    block: "Block",
    lot: "Lot",
    landmark: "Kulay ng Gate / Palatandaan / Habilin (Opsyonal)",
    paymentMethod: "Paano Ka Magbabayad sa eZBai Admin?",
    payCashExact: "Cash Pagdating ng Admin (Eksaktong Bayad)",
    payCashChange: "Cash Pagdating ng Admin (Kailangan ng Sukli)",
    payGCash: "Bayad gamit ang GCash sa eZBai Admin",
    exactAmountInstruction:
      "Pakihanda ang eksaktong halagang ito pagdating ng eZBai Admin:",
    cashGivenLabel: "Magkanong cash ang ibibigay mo? (₱)",
    calculatedChange: "Sukling dadalhin ng eZBai Admin para sa iyo:",
    insufficientCashError:
      "Ang ibibigay mong cash ay dapat mas malaki o katumbas ng babayaran.",
    gcashInstruction:
      "Magpadala ng bayad sa eZBai Official GCash: 0917-888-2026 (eZBai Admin), pagkatapos ay ilagay ang GCash Reference Number sa ibaba.",
    gcashRefLabel: "GCash Reference Number (13 numero)",
    gcashRefPlaceholder: "Ilagay ang 13-digit ref no. dito",
    placeCombinedOrder: "Ipasa ang Order sa Admin",
    validationRequired:
      "Pakilagay ang iyong Phase, Block, Lot, at Cellphone/Messenger.",
    validationGCash: "Maglagay ng tamang GCash reference number.",
    orderSuccessTitle: "Naipadala na ang Order sa Admin!",
    st_New: "Bagong Order",
    st_Confirmed: "Kumpirmado Na",
    st_Preparing: "Inihahanda Na",
    st_ReadyForCollection: "Handa nang Kunin",
    st_OutForDelivery: "Papunta Na ang Admin",
    st_Delivered: "Naihatid Na",
    st_PaymentCollected: "Nabayaran Na",
    st_Completed: "Tapos Na",
    st_Pending: "Naghihintay",
    ridePageTitle: "Mag-book ng Sakay (Bao-Bao / Tricycle)",
    ridePageSub: "Mag-request ng Bao-Bao o Tricycle sa subdibisyon para sa pasahero at dala.",
    vehicleTypeLabel: "Piliin ang Sasakyan",
    vehicleBaoBao: "Bao-Bao (Electric / Bajaj)",
    vehicleTricycle: "Tricycle",
    pickupLocation: "Saan Ka Susunduin (Phase, Block, Lot)",
    destination: "Saan Ka Pupunta",
    dateAndTime: "Petsa at Oras ng Sakay",
    passengers: "Ilang Pasahero",
    cargoInfo: "Mga Dala / Bagahe / Pinamili",
    submitRideBooking: "I-book ang Bao-Bao / Tricycle",
    rideSuccessMsg: "Na-book na ang sakay! Reference No.:",
    helpPageTitle: "Bayad-Tubig, Pasuyo at Tanong sa Admin",
    helpPageSub: "Mga serbisyong pang-komunidad na inaasikaso ng eZBai Admin.",
    tabWaterBill: "Bayad sa Tubig",
    tabOtherServices: "Iba Pang Pasuyo",
    tabInquiry: "Magtanong sa Admin",
    billAmount: "Halaga ng Water Bill (₱)",
    dueDate: "Petsa ng Due Date",
    convenienceFee: "Bayad sa Serbisyo ng Admin",
    totalToCollect: "Kabuuang Kokolektahin",
    submitWaterBill: "Ipadala ang Water Bill Request",
    serviceType: "Anong Pasuyo ang Kailangan Mo?",
    srvWaterRefill: "Pagkuha at Paghatid ng Water Refill",
    srvPrinting: "Pag-print ng Dokumento at Layout",
    srvErrand: "Pasuyo / Pagkuha ng Padala sa Subdibisyon",
    serviceDetails: "Isulat ang Detalye o Habilin",
    submitServiceReq: "Ipadala ang Pasuyo",
    inquirySubject: "Paksa ng Tanong",
    inquiryMessage: "Isulat ang Tanong Mo sa eZBai Admin",
    submitInquiry: "Ipadala ang Tanong",
    myOrdersTitle: "Aking mga Order, Sakay at Pasuyo",
    filterOrders: "Mga Order",
    filterRides: "Mga Sakay",
    filterServices: "Tulong/Bills",
    filterInquiries: "Mga Tanong",
    weightConfirmedBadge: "Kumpirmado ang Eksaktong Timbang",
    weightEstimatedBadge: "Tantyang Timbang Pa Lang",
    gcashVerified: "Beripikado ang GCash",
    codCollected: "Nabayaran na ang Cash",
    savedLanguageNote:
      "Ang napiling wika ay naka-save sa account mo at hindi magbabago kahit mag-login ka sa ibang cellphone.",
    savedAddress: "Naka-save na Address ng Bahay",
    approvedArea: "Aprubadong Subdibisyon",
    activeProducts: "Mga Paninda at Serbisyo Ko",
    assignedTasks: "Mga Order na Ihahanda",
    addNewProductBtn: "+ Mag-post ng Paninda",
    addNewServiceBtn: "+ Mag-post ng Serbisyo",
    newProductFormTitle: "Mag-post ng Paninda o Serbisyo",
    listingTypeLabel: "Ano ang Ipo-post Mo?*",
    listingTypeProduct: "Paninda (Itlog, Bigas, Isda, Gamit)",
    listingTypeService: "Serbisyo (Printing, Repair, Pasuyo, Atbp.)",
    basicInfoSection: "1. Pangalan at Detalye",
    productNameEn: "Pangalan sa English (Kailangan)*",
    productNameTl: "Pangalan sa Tagalog (Opsyonal)",
    productNameCeb: "Pangalan sa Bisaya (Opsyonal)",
    productDescEn: "Maikling Paglalarawan sa English (Kailangan)*",
    photosSection: "2. Mga Larawan",
    uploadPhotoBtn: "Kumuha / Pumili ng Larawan",
    orPickSamplePhoto: "O pumili ng halimbawang larawan:",
    addExtraPhotoBtn: "+ Magdagdag ng Larawan",
    productUnitLabel: "Yunit (hal. Tray, Kg, Bote, Serbisyo)",
    minOrderQtyLabel: "Pinakamababang Dami ng Order",
    sizesAndPricesSection: "3. Mga Laki, Timbang, Parte, Package at Presyo",
    sizesHelperText:
      "Ilagay ang lahat ng pagpipilian kasama ang presyo at panimulang stock.",
    optionNamePlaceholder: "Pangalan ng pagpipilian (hal. Large - Full Tray / 10 Pages)",
    priceLabel: "Presyo (₱)",
    stockLabel: "Dami ng Stock",
    isVariableWeight: "Kailangang timbangin bago bayaran (isda, baboy, manok)",
    addAnotherOptionBtn: "+ Magdagdag ng Isa Pang Pagpipilian",
    submitForApproval: "Ipasa sa Admin para Aprubahan",
    supplierRuleNotice:
      "Paalala: Sinusuri at inaaprubahan muna ng eZBai Admin ang bawat paninda o serbisyo. Ang Admin ang maghahatid at maniningil ng bayad.",
    markPreparing: "Simulang Ihanda",
    markReadyCollection: "Handa nang Kunin ng Admin",
    updateStock: "Dagdag +5 Stock",
    adminCenter: "Admin Control Center",
    urgentNewOrderBanner: "MAY BAGONG ORDER! Pindutin para ihanda:",
    pendingApprovals: "Lahat ng Paninda at Serbisyo (Approve / Burahin)",
    approveProduct: "Aprubahan at Ipakita",
    rejectProduct: "Huwag Aprubahan",
    removeListingBtn: "Burahin ang Listahan",
    confirmRemoveTitle: "Burahin ang Paninda o Serbisyong Ito?",
    confirmRemoveMsg:
      "Permanenteng mabubura ang paninda o serbisyong ito sa listahan at sa tindahan.",
    confirmRemoveYes: "Oo, Burahin",
    listingRemovedToast: "Nabura na ang listahan.",
    adminCollectionChecklist: "Pagkuha at Paghahatid Gamit ang Sasakyan ng Admin",
    itemCollectedCheck: "Nakuha sa Supplier at Handa Na",
    markItemCollected: "Markahang Nakuha Na",
    markDeliveredAndPaidBtn: "Markahang Naihatid at Nabayaran Na",
    deliveryAddressLabel: "Ihahatid Sa",
    variationControls: "Itakda ang Availability ng Bawat Pagpipilian",
    advanceStatus: "Ilipat ang Order sa Susunod",
    confirmFinalWeight: "I-save ang Eksaktong Presyo (₱)",
    verifyGCashBtn: "Kumpirmahin ang GCash",
    recordCODBtn: "Nakuha na ang Cash",
    servicesHubTitle: "Mga Sakay, Water Bill at Tanong",
    confirmBookingBtn: "Kumpirmahin ang Sakay",
    completeServiceBtn: "Markahang Tapos Na",
    replyInquiryBtn: "Markahang Nasagot Na",
    alertTemplatesTitle: "Personalized na Abiso sa Admin (3 Wika)",
    notificationsDrawerTitle: "Mga Live na Abiso sa Admin",
    markAllRead: "Nabasa na lahat",
    noNotifications: "Wala pang abiso ngayon.",
    searchUsersPlaceholder: "Hanapin ang ID (EZC/EZS), pangalan, o numero/Messenger...",
    suspendAccount: "Ihinto Muna",
    activateAccount: "Ibalik",
    activeStatus: "Aktibo"
  },
  ceb: {
    appName: "eZBai",
    subtitle: "Online Order",
    langName: "Bisaya",
    languagePrompt: "Pinulongan:",
    chooseLanguage: "Pilia ang imong pinulongan",
    roleCustomer: "Mamamalit",
    roleSupplier: "Supplier",
    roleAdmin: "Admin",
    loginScreenTitle: "Maayong Pag-abot sa eZBai",
    loginScreenSub: "Pag-sign in kausa o pag-register aron makuha ang permanenteng Unique ID. Naka-save na kini sa sunod nimong pag-abli.",
    tabSignIn: "Mag-Sign In",
    tabRegister: "Mag-Register / ID",
    loginIdentifierLabel: "Imong Unique ID, Cellphone, o Messenger",
    loginIdentifierPlaceholder: "pananglitan: EZC-000001, 0917-452-8810, o m.me/juan",
    pinLabel: "Imong Sikretong PIN / Password*",
    pinPlaceholder: "Isulat ang imong PIN o password",
    createPinLabel: "Paghimo og Sikretong PIN / Password (min. 4)*",
    createPinPlaceholder: "pananglitan: 1234",
    signInBtn: "Sulod sa Akong Account",
    invalidLoginError: "Sayop ang ID/Cellphone o PIN. Sulayi pag-usab o pag-Register.",
    logoutBtn: "Mag-Log Out",
    privacyBanner: "Pribado ug naay PIN: Ikaw ra ang makaabli sa imong account. Admin ra ang naay access sa tanan.",
    registerBuyerTab: "Buyer Sign Up",
    registerSupplierTab: "Supplier Sign Up",
    fullNameLabel: "Tibuok Ngalan Nimo*",
    businessNameLabel: "Ngalan sa Tindahan / Negosyo*",
    contactMethodLabel: "Gamiton sa Pag-register*",
    methodPhone: "Numero sa Cellphone",
    methodMessenger: "Messenger Account",
    phoneOrMessengerPlaceholder: "pananglitan: 0917-123-4567 o m.me/juan.delacruz",
    createAccountBtn: "Paghimo og Account ug Kuhaa ang ID",
    loggedInAs: "Maayong adlaw",
    navMarket: "Tindahan",
    navRides: "Book a Ride",
    navHelp: "Tabang/Bills",
    navOrders: "Mga Order",
    navAccount: "Account Ko",
    navSupDash: "Supplier Home",
    navSupProducts: "Mga Listahan",
    navSupOrders: "Andamon",
    navAdmOrders: "Mga Order",
    navAdmCatalog: "Baligya/Serbisyo",
    navAdmServices: "Sakay/Tabang",
    navAdmUsers: "Mga Miyembro",
    navAdmAlerts: "Pahibalo",
    city: "Siyudad",
    subdivision: "Subdibisyon",
    locationWarningTitle: "Hawanan ang Imong Shopping Bag?",
    locationWarningMsg:
      "Naa nay sulod ang imong bag gikan sa laing subdibisyon. Mahawanan kini kung mobalhin ka og subdibisyon.",
    confirmClearBag: "Hawanan ug Balhin",
    cancel: "Ayaw Sa",
    promoBannerTitle: "Delivery sa eZBai Admin (Kaugalingong Sakyanan)!",
    promoBannerSub:
      "Pag-order gikan sa lain-laing Supplier sa usa ka bag. Kuhaon ug ihatod sa eZBai Admin gamit ang kaugalingong sakyanan diretso sa imong Phase, Block ug Lot.",
    searchPlaceholder: "Pangita og itlog, bugas, isda, baboy, tubig, serbisyo...",
    allCategories: "Tanan",
    catConsumables: "Pagkaon ug Gamit",
    catServices: "Bayad-Tubig ug Sugo",
    statusAvailable: "Mapalit Na",
    statusComingSoon: "Hapit Na",
    statusOutOfStock: "Nahutdan Na",
    statusNotAvailable: "Gitago",
    statusPending: "Naghuwat og Approval",
    startingAt: "Sugod sa",
    tapToChoose: "Pilia",
    soldBy: "Supplier",
    selectVariation: "Pilia ang Gidak-on, Timbang, Parte, o Putus",
    unitLabel: "Baligya matag",
    minOrderLabel: "Pinakagamay nga order",
    addToCart: "Ibutang sa Bag",
    cannotOrderComingSoon: "Hapit Na – Dili pa pwede ma-order",
    cannotOrderOutOfStock: "Nahutdan Na – Walay stock karon",
    variableWeightNote:
      "Timbangon nga baligya (isda/karne): Bana-bana pa lang ang presyo. Timbangon una kini sa Admin sa dili pa ka mobayad.",
    addedToBagToast: "Nabutang na sa imong shopping bag!",
    shoppingBag: "Imong Shopping Bag",
    emptyBagTitle: "Walay sulod ang imong bag",
    emptyBagSub:
      "Tan-awa ang mga baligya sa imong subdibisyon ug pindota ang gusto nimong paliton.",
    browseMarket: "Balik sa Tindahan",
    groupedBySupplier: "Gigrupo matag Supplier • Hatod sa eZBai Admin",
    adminTransportBadge: "Hatod sa eZBai Admin Lamang (Kaugalingong Sakyanan)",
    itemsSubtotal: "Kantidad sa mga Baligya",
    deliveryFee: "Bayad sa Admin Delivery",
    totalAmount: "Kinatibuk-ang Bayranan",
    proceedCheckout: "Padayon sa Checkout",
    checkoutTitle: "Humana ang Imong Order",
    deliveryDetails: "Asa Ihatod sa Admin?",
    customerName: "Tibuok Ngalan Nimo",
    contactNumber: "Cellphone Number o Messenger",
    phase: "Phase",
    block: "Block",
    lot: "Lot",
    landmark: "Kolor sa Gate / Timailhan / Tugon (Opsyonal)",
    paymentMethod: "Unsaon Nimo Pagbayad sa eZBai Admin?",
    payCashExact: "Cash Inig Abot sa Admin (Eksaktong Bayad)",
    payCashChange: "Cash Inig Abot sa Admin (Kinahanglan og Sukli)",
    payGCash: "Bayad gamit ang GCash sa eZBai Admin",
    exactAmountInstruction:
      "Palihug andama kining eksaktong kantidad inig abot sa eZBai Admin:",
    cashGivenLabel: "Pila ka cash ang imong itunol? (₱)",
    calculatedChange: "Sukli nga dad-on sa eZBai Admin para nimo:",
    insufficientCashError:
      "Ang imong itunol nga cash kinahanglan mas dako o pareho sa bayranan.",
    gcashInstruction:
      "Ipadala ang bayad sa eZBai Official GCash: 0917-888-2026 (eZBai Admin), dayon isulat ang GCash Reference Number sa ubos.",
    gcashRefLabel: "GCash Reference Number (13 ka numero)",
    gcashRefPlaceholder: "Isulat ang 13-digit ref no. dinhi",
    placeCombinedOrder: "Ipasa ang Order sa Admin",
    validationRequired:
      "Palihug isulat ang imong Phase, Block, Lot, ug Cellphone/Messenger.",
    validationGCash: "Pagbutang og saktong GCash reference number.",
    orderSuccessTitle: "Napadala na ang Order sa Admin!",
    st_New: "Bag-ong Order",
    st_Confirmed: "Kumpirmado Na",
    st_Preparing: "Giandam Na",
    st_ReadyForCollection: "Andam na Kuhaon",
    st_OutForDelivery: "Padulong Na ang Admin",
    st_Delivered: "Nahatod Na",
    st_PaymentCollected: "Nabayran Na",
    st_Completed: "Human Na",
    st_Pending: "Naghuwat",
    ridePageTitle: "Mag-book og Sakay (Bao-Bao / Tricycle)",
    ridePageSub: "Pag-request og Bao-Bao o Tricycle sa subdibisyon para sa pasahero ug dala.",
    vehicleTypeLabel: "Pilia ang Sakyanan",
    vehicleBaoBao: "Bao-Bao (Electric / Bajaj)",
    vehicleTricycle: "Tricycle",
    pickupLocation: "Asa Ka Kuhaon (Phase, Block, Lot)",
    destination: "Asa Ka Padulong",
    dateAndTime: "Petsa ug Oras sa Sakay",
    passengers: "Pila ka Pasahero",
    cargoInfo: "Mga Dala / Bagahe / Pinamalit",
    submitRideBooking: "I-book ang Bao-Bao / Tricycle",
    rideSuccessMsg: "Na-book na ang sakay! Reference No.:",
    helpPageTitle: "Bayad-Tubig, Sugo ug Pangutana sa Admin",
    helpPageSub: "Mga serbisyo sa komunidad nga atimanon sa eZBai Admin.",
    tabWaterBill: "Bayad sa Tubig",
    tabOtherServices: "Ubang Sugo",
    tabInquiry: "Pangutana sa Admin",
    billAmount: "Kantidad sa Water Bill (₱)",
    dueDate: "Petsa sa Due Date",
    convenienceFee: "Bayad sa Serbisyo sa Admin",
    totalToCollect: "Kinatibuk-ang Kolektahon",
    submitWaterBill: "Ipadala ang Water Bill Request",
    serviceType: "Unsang Sugo ang Imong Kinahanglan?",
    srvWaterRefill: "Kuha ug Hatod sa Water Refill",
    srvPrinting: "Pag-print og Dokumento ug Layout",
    srvErrand: "Sugo / Kuha og Padala sa Subdibisyon",
    serviceDetails: "Isulat ang Detalye o Tugon",
    submitServiceReq: "Ipadala ang Sugo",
    inquirySubject: "Ulohan sa Pangutana",
    inquiryMessage: "Isulat ang Pangutana Nimo sa eZBai Admin",
    submitInquiry: "Ipadala ang Pangutana",
    myOrdersTitle: "Akong mga Order, Sakay ug Sugo",
    filterOrders: "Mga Order",
    filterRides: "Mga Sakay",
    filterServices: "Tabang/Bills",
    filterInquiries: "Pangutana",
    weightConfirmedBadge: "Kumpirmado ang Eksaktong Timbang",
    weightEstimatedBadge: "Bana-bana pa nga Timbang",
    gcashVerified: "Kumpirmado ang GCash",
    codCollected: "Nabayran na ang Cash",
    savedLanguageNote:
      "Ang napiling pinulongan naka-save sa imong account ug dili mausab bisan mag-login ka sa laing cellphone.",
    savedAddress: "Naka-save nga Address sa Balay",
    approvedArea: "Aprubadong Subdibisyon",
    activeProducts: "Mga Baligya ug Serbisyo Ko",
    assignedTasks: "Mga Order nga Andamon",
    addNewProductBtn: "+ Pag-post og Baligya",
    addNewServiceBtn: "+ Pag-post og Serbisyo",
    newProductFormTitle: "Pag-post og Baligya o Serbisyo",
    listingTypeLabel: "Unsa ang Imong I-post?*",
    listingTypeProduct: "Baligya (Itlog, Bugas, Isda, Gamit)",
    listingTypeService: "Serbisyo (Printing, Repair, Sugo, Uban pa)",
    basicInfoSection: "1. Ngalan ug Detalye",
    productNameEn: "Ngalan sa English (Kinahanglan)*",
    productNameTl: "Ngalan sa Tagalog (Opsyonal)",
    productNameCeb: "Ngalan sa Bisaya (Opsyonal)",
    productDescEn: "Mubo nga Deskripsyon sa English (Kinahanglan)*",
    photosSection: "2. Mga Hulagway",
    uploadPhotoBtn: "Pili og Hulagway sa Cellphone",
    orPickSamplePhoto: "O pili og pananglitan nga hulagway:",
    addExtraPhotoBtn: "+ Dugang Hulagway",
    productUnitLabel: "Yunit (pananglitan: Tray, Kg, Botelya, Serbisyo)",
    minOrderQtyLabel: "Pinakagamay nga Gidaghanon sa Order",
    sizesAndPricesSection: "3. Mga Gidak-on, Timbang, Parte, Package ug Presyo",
    sizesHelperText:
      "Ibutang ang tanang kapilian uban ang presyo ug sinugdanang stock.",
    optionNamePlaceholder: "Ngalan sa kapilian (pananglitan: Large - Full Tray / 10 Pages)",
    priceLabel: "Presyo (₱)",
    stockLabel: "Gidaghanon sa Stock",
    isVariableWeight: "Kinahanglan timbangon sa dili pa bayaran (isda, baboy, manok)",
    addAnotherOptionBtn: "+ Dugang og Laing Kapilian",
    submitForApproval: "Ipasa sa Admin para Aprubahan",
    supplierRuleNotice:
      "Pahinumdom: Susihon ug aprubahan una sa eZBai Admin ang matag baligya o serbisyo. Ang Admin ang mohatod ug mokolekta sa bayad.",
    markPreparing: "Sugdi og Andam",
    markReadyCollection: "Andam na Kuhaon sa Admin",
    updateStock: "Dugang +5 Stock",
    adminCenter: "Admin Control Center",
    urgentNewOrderBanner: "NAAY BAG-ONG ORDER! Pindota aron andamon:",
    pendingApprovals: "Tanang Baligya ug Serbisyo (Approve / Tangtang)",
    approveProduct: "Aprubahan ug Ipakita",
    rejectProduct: "Ayaw Aprubahi",
    removeListingBtn: "Tangtanga ang Listahan",
    confirmRemoveTitle: "Tangtangon Kining Baligya o Serbisyo?",
    confirmRemoveMsg:
      "Permanenteng matangtang kining baligya o serbisyo sa listahan ug sa tindahan.",
    confirmRemoveYes: "Oo, Tangtanga",
    listingRemovedToast: "Natangtang na ang listahan.",
    adminCollectionChecklist: "Pagkuha ug Paghatod Gamit ang Sakyanan sa Admin",
    itemCollectedCheck: "Nakuha sa Supplier ug Andam Na",
    markItemCollected: "Markahang Nakuha Na",
    markDeliveredAndPaidBtn: "Markahang Nahatod ug Nabayran Na",
    deliveryAddressLabel: "Ihatod Sa",
    variationControls: "Itakda ang Availability sa Matag Kapilian",
    advanceStatus: "Ibalhin ang Order sa Sunod",
    confirmFinalWeight: "I-save ang Eksaktong Presyo (₱)",
    verifyGCashBtn: "Kumpirmaha ang GCash",
    recordCODBtn: "Nadawat na ang Cash",
    servicesHubTitle: "Mga Sakay, Water Bill ug Pangutana",
    confirmBookingBtn: "Kumpirmaha ang Sakay",
    completeServiceBtn: "Markahang Human Na",
    replyInquiryBtn: "Markahang Natubag Na",
    alertTemplatesTitle: "Personalized nga Pahibalo sa Admin (3 ka Pinulongan)",
    notificationsDrawerTitle: "Mga Live nga Pahibalo sa Admin",
    markAllRead: "Nabasa na tanan",
    noNotifications: "Wala pay pahibalo karon.",
    searchUsersPlaceholder: "Pangitaa ang ID (EZC/EZS), ngalan, o numero/Messenger...",
    suspendAccount: "Hunonga Sa",
    activateAccount: "Ibalik",
    activeStatus: "Aktibo"
  }
};

// ============================================================================
// 2. INITIAL LOCATIONS, USERS, PRODUCTS & SAMPLE RECORDS
// ============================================================================
const LOCATIONS = {
  "Butuan City": ["Lumina – Taguibo", "Camella Homes – Villa Kananga", "Polys – Libertad"],
  "Cabadbaran City": ["Poblacion 1", "Tolosa Highlands"]
};

const ORDER_PIPELINE = [
  "New",
  "Confirmed",
  "Preparing",
  "ReadyForCollection",
  "OutForDelivery",
  "Delivered",
  "PaymentCollected",
  "Completed"
];

const INITIAL_USERS = [
  {
    id: "EZC-000001",
    role: "Customer",
    name: "Maria Clara Santos",
    contactType: "Phone",
    phone: "0917-452-8810",
    pin: "1234",
    city: "Butuan City",
    subdivision: "Lumina – Taguibo",
    address: "Phase 2, Block 14, Lot 8",
    status: "Active"
  },
  {
    id: "EZC-000002",
    role: "Customer",
    name: "Juanito Reyes",
    contactType: "Messenger",
    phone: "m.me/juanito.reyes",
    pin: "1234",
    city: "Butuan City",
    subdivision: "Lumina – Taguibo",
    address: "Phase 1, Block 5, Lot 19",
    status: "Active"
  },
  {
    id: "EZS-000001",
    role: "Supplier",
    name: "Taguibo Fresh Farm & Mart",
    contactPerson: "Mang Tomas Villanueva",
    contactType: "Phone",
    phone: "0918-774-1120",
    pin: "1234",
    city: "Butuan City",
    subdivision: "Lumina – Taguibo",
    address: "Phase 1, Block 2, Lot 3",
    status: "Active"
  },
  {
    id: "EZS-000002",
    role: "Supplier",
    name: "Butuan Bay Catch & Meats",
    contactPerson: "Aling Nena Magbanua",
    contactType: "Messenger",
    phone: "m.me/butuanbay.meats",
    pin: "1234",
    city: "Butuan City",
    subdivision: "Lumina – Taguibo",
    address: "Phase 3, Block 8, Lot 11",
    status: "Active"
  },
  {
    id: "EZA-000001",
    role: "Admin",
    name: "eZBai Community Admin",
    phone: "0917-888-2026",
    pin: "admin2026",
    city: "Butuan City",
    subdivision: "Lumina – Taguibo",
    status: "Active"
  }
];

const INITIAL_PRODUCTS = [
  {
    id: "PROD-01",
    supplierId: "EZS-000001",
    supplierName: "Taguibo Fresh Farm & Mart",
    city: "Butuan City",
    subdivision: "Lumina – Taguibo",
    category: "Consumables",
    unit: "Tray",
    minOrderQty: 1,
    approvalStatus: "Approved",
    isVariableWeight: false,
    emoji: "🥚",
    mainPhotoUrl: null,
    extraPhotoUrls: [],
    bgGradient: "from-amber-50 to-orange-100",
    name: {
      en: "Fresh Farm Eggs",
      tl: "Sariwang Itlog",
      ceb: "Lab-as nga Itlog"
    },
    description: {
      en: "Daily harvested farm eggs from Taguibo poultry. Clean, thick shells.",
      tl: "Araw-araw na ani mula sa manukan ng Taguibo. Malinis at sariwa.",
      ceb: "Adlaw-adlaw nga ani gikan sa manokan sa Taguibo. Presko ug limpyo."
    },
    variations: [
      { id: "v-egg-1", label: "Medium – Half Tray (15 pcs)", price: 115, stock: 24, status: "Available", isVariableWeight: false },
      { id: "v-egg-2", label: "Medium – Full Tray (30 pcs)", price: 220, stock: 18, status: "Available", isVariableWeight: false },
      { id: "v-egg-3", label: "Large – Full Tray (30 pcs)", price: 245, stock: 12, status: "Available", isVariableWeight: false },
      { id: "v-egg-4", label: "XL – Full Tray (30 pcs)", price: 270, stock: 0, status: "Out of Stock", isVariableWeight: false }
    ]
  },
  {
    id: "PROD-02",
    supplierId: "EZS-000001",
    supplierName: "Taguibo Fresh Farm & Mart",
    city: "Butuan City",
    subdivision: "Lumina – Taguibo",
    category: "Consumables",
    unit: "Sack / Pack",
    minOrderQty: 1,
    approvalStatus: "Approved",
    isVariableWeight: false,
    emoji: "🌾",
    mainPhotoUrl: null,
    extraPhotoUrls: [],
    bgGradient: "from-yellow-50 to-amber-100",
    name: {
      en: "Dinorado Rice",
      tl: "Bigas na Dinorado",
      ceb: "Bug-as nga Dinorado"
    },
    description: {
      en: "Soft, fragrant, newly milled Agusan Valley white rice.",
      tl: "Malambot, mabango, at bagong giling na puting bigas mula sa Agusan.",
      ceb: "Humok, humot, ug bag-ong galing nga puting bugas gikan sa Agusan."
    },
    variations: [
      { id: "v-rice-1", label: "2 kg Pack", price: 116, stock: 40, status: "Available", isVariableWeight: false },
      { id: "v-rice-2", label: "5 kg Sack", price: 285, stock: 25, status: "Available", isVariableWeight: false },
      { id: "v-rice-3", label: "10 kg Sack", price: 560, stock: 15, status: "Available", isVariableWeight: false },
      { id: "v-rice-4", label: "25 kg Sack", price: 1375, stock: 8, status: "Available", isVariableWeight: false }
    ]
  },
  {
    id: "PROD-03",
    supplierId: "EZS-000002",
    supplierName: "Butuan Bay Catch & Meats",
    city: "Butuan City",
    subdivision: "Lumina – Taguibo",
    category: "Consumables",
    unit: "Kg",
    minOrderQty: 1,
    approvalStatus: "Approved",
    isVariableWeight: true,
    emoji: "🐟",
    mainPhotoUrl: null,
    extraPhotoUrls: [],
    bgGradient: "from-sky-50 to-blue-100",
    name: {
      en: "Fresh Yellowfin Tuna",
      tl: "Sariwang Tambakol (Yellowfin)",
      ceb: "Lab-as nga Bariles (Yellowfin)"
    },
    description: {
      en: "Morning catch from Butuan Bay. Cleaned and sliced to your cut preference.",
      tl: "Huling umaga mula sa Butuan Bay. Nilinis at hiniwa ayon sa gusto mo.",
      ceb: "Kuhang buntag gikan sa Butuan Bay. Limpyo ug gihiwa sumala sa imong gusto."
    },
    variations: [
      { id: "v-fish-1", label: "Body Steak Cut (~1 kg est.)", price: 340, stock: 10, status: "Available", isVariableWeight: true },
      { id: "v-fish-2", label: "Head & Belly Sinigang Cut (~1 kg)", price: 260, stock: 8, status: "Available", isVariableWeight: true },
      { id: "v-fish-3", label: "Tulingan Whole (~1 kg est.)", price: 210, stock: 14, status: "Available", isVariableWeight: true }
    ]
  },
  {
    id: "PROD-04",
    supplierId: "EZS-000002",
    supplierName: "Butuan Bay Catch & Meats",
    city: "Butuan City",
    subdivision: "Lumina – Taguibo",
    category: "Consumables",
    unit: "Kg",
    minOrderQty: 1,
    approvalStatus: "Approved",
    isVariableWeight: true,
    emoji: "🥩",
    mainPhotoUrl: null,
    extraPhotoUrls: [],
    bgGradient: "from-rose-50 to-red-100",
    name: {
      en: "Fresh Pork Cuts",
      tl: "Sariwang Karne ng Baboy",
      ceb: "Lab-as nga Karne sa Baboy"
    },
    description: {
      en: "Locally raised, inspected pork. Choice cuts for adobo, grill, or sinigang.",
      tl: "Sariwang lokal na baboy. Piling hiwa para sa adobo, ihaw, o sinigang.",
      ceb: "Presko nga lokal nga baboy. Piling hiwa para sa adobo, sinugba, o tinola."
    },
    variations: [
      { id: "v-pork-1", label: "Pork Belly / Liempo (~1 kg est.)", price: 365, stock: 12, status: "Available", isVariableWeight: true },
      { id: "v-pork-2", label: "Pork Chops (~1 kg est.)", price: 340, stock: 9, status: "Available", isVariableWeight: true },
      { id: "v-pork-3", label: "Ground Pork / Giniling (~500g)", price: 175, stock: 15, status: "Available", isVariableWeight: true }
    ]
  },
  {
    id: "PROD-05",
    supplierId: "EZS-000002",
    supplierName: "Butuan Bay Catch & Meats",
    city: "Butuan City",
    subdivision: "Lumina – Taguibo",
    category: "Consumables",
    unit: "Kg / Whole",
    minOrderQty: 1,
    approvalStatus: "Approved",
    isVariableWeight: true,
    emoji: "🍗",
    mainPhotoUrl: null,
    extraPhotoUrls: [],
    bgGradient: "from-orange-50 to-amber-100",
    name: {
      en: "Dressed Chicken",
      tl: "Sariwang Manok",
      ceb: "Lab-as nga Manok"
    },
    description: {
      en: "Clean, chilled dressed chicken available whole or by choice parts.",
      tl: "Malinis at sariwang manok, buo o per piraso.",
      ceb: "Limpyo ug presko nga manok, tibuok o pinili nga parte."
    },
    variations: [
      { id: "v-chk-1", label: "Whole Dressed (~1.3 kg est.)", price: 255, stock: 11, status: "Available", isVariableWeight: true },
      { id: "v-chk-2", label: "Chicken Breast Fillet (~1 kg)", price: 240, stock: 7, status: "Available", isVariableWeight: true },
      { id: "v-chk-3", label: "Drumsticks & Thighs (~1 kg)", price: 225, stock: 10, status: "Available", isVariableWeight: true }
    ]
  },
  {
    id: "PROD-06",
    supplierId: "EZS-000001",
    supplierName: "Taguibo Fresh Farm & Mart",
    city: "Butuan City",
    subdivision: "Lumina – Taguibo",
    category: "Consumables",
    unit: "5-Gallon Jug",
    minOrderQty: 1,
    approvalStatus: "Approved",
    isVariableWeight: false,
    emoji: "💧",
    mainPhotoUrl: null,
    extraPhotoUrls: [],
    bgGradient: "from-cyan-50 to-sky-100",
    name: {
      en: "Purified Drinking Water",
      tl: "Purified na Inuming Tubig",
      ceb: "Purified nga Tubig Mainom"
    },
    description: {
      en: "5-gallon mineral/purified water. Swap empty container or buy new.",
      tl: "5-galon na malinis na tubig. Palit-lalagyan o bagong galon.",
      ceb: "5-galon nga limpyo nga tubig mainom. Ilis sudlanan o bag-ong galon."
    },
    variations: [
      { id: "v-wat-1", label: "5-Gallon Refill (Swap Jug)", price: 35, stock: 50, status: "Available", isVariableWeight: false },
      { id: "v-wat-2", label: "New Slim Jug + Water", price: 185, stock: 12, status: "Available", isVariableWeight: false }
    ]
  },
  {
    id: "PROD-07",
    supplierId: "EZS-000001",
    supplierName: "Taguibo Fresh Farm & Mart",
    city: "Butuan City",
    subdivision: "Lumina – Taguibo",
    category: "Consumables",
    unit: "Bottle",
    minOrderQty: 1,
    approvalStatus: "Approved",
    isVariableWeight: false,
    emoji: "🍯",
    mainPhotoUrl: null,
    extraPhotoUrls: [],
    bgGradient: "from-amber-100 to-yellow-200",
    name: {
      en: "Wild Forest Honey",
      tl: "Purong Pulot-Pukyutan",
      ceb: "Purong Dugos sa Putyukan"
    },
    description: {
      en: "100% pure raw honey harvested from Caraga mountain forests.",
      tl: "100% purong pulot mula sa kabundukan ng Caraga.",
      ceb: "100% purong dugos gikan sa kabukiran sa Caraga."
    },
    variations: [
      { id: "v-hon-1", label: "350ml Glass Jar", price: 240, stock: 0, status: "Coming Soon", isVariableWeight: false },
      { id: "v-hon-2", label: "750ml Long-Neck Bottle", price: 460, stock: 0, status: "Coming Soon", isVariableWeight: false }
    ]
  },
  {
    id: "PROD-08",
    supplierId: "EZS-000001",
    supplierName: "Taguibo Fresh Farm & Mart",
    city: "Butuan City",
    subdivision: "Lumina – Taguibo",
    category: "Consumables",
    unit: "Hand / Sipi",
    minOrderQty: 1,
    approvalStatus: "Pending Approval",
    isVariableWeight: false,
    emoji: "🍌",
    mainPhotoUrl: null,
    extraPhotoUrls: [],
    bgGradient: "from-lime-50 to-green-100",
    name: {
      en: "Lakatan Bananas (1 Hand)",
      tl: "Saging na Lakatan (1 Piling)",
      ceb: "Saging nga Lakatan (1 Sipi)"
    },
    description: {
      en: "Sweet ripe Taguibo backyard bananas.",
      tl: "Matamis at hinog na saging mula sa Taguibo.",
      ceb: "Tam-is ug hinog nga saging gikan sa Taguibo."
    },
    variations: [
      { id: "v-ban-1", label: "1 Hand (~1.5 kg)", price: 95, stock: 15, status: "Available", isVariableWeight: false }
    ]
  },
  {
    id: "PROD-09",
    supplierId: "EZS-000002",
    supplierName: "Butuan Bay Catch & Meats",
    city: "Butuan City",
    subdivision: "Camella Homes – Villa Kananga",
    category: "Consumables",
    unit: "Pack",
    minOrderQty: 1,
    approvalStatus: "Approved",
    isVariableWeight: false,
    emoji: "🦐",
    mainPhotoUrl: null,
    extraPhotoUrls: [],
    bgGradient: "from-pink-50 to-rose-100",
    name: {
      en: "Fresh Tiger Prawns",
      tl: "Sariwang Sugpo",
      ceb: "Lab-as nga Lukon"
    },
    description: {
      en: "Large brackishwater prawns exclusive to Camella Villa Kananga hub.",
      tl: "Malalaking sugpo para sa Camella Villa Kananga.",
      ceb: "Dagkong lukon para sa Camella Villa Kananga."
    },
    variations: [
      { id: "v-prw-1", label: "500g Pack", price: 320, stock: 10, status: "Available", isVariableWeight: false }
    ]
  },
  {
    id: "PROD-10",
    supplierId: "EZS-000001",
    supplierName: "Taguibo Fresh Farm & Mart",
    city: "Butuan City",
    subdivision: "Lumina – Taguibo",
    category: "Services",
    unit: "Service / Job",
    minOrderQty: 1,
    approvalStatus: "Approved",
    isVariableWeight: false,
    emoji: "🖨️",
    mainPhotoUrl: null,
    extraPhotoUrls: [],
    bgGradient: "from-indigo-50 to-sky-100",
    name: {
      en: "Document Printing & Tarpaulin Layout",
      tl: "Pag-print ng Dokumento at Tarpaulin",
      ceb: "Pag-print og Dokumento ug Tarpaulin"
    },
    description: {
      en: "Fast school/office printing, photocopy, and birthday tarp layout inside Lumina.",
      tl: "Mabilis na printing, photocopy, at tarpaulin layout sa loob ng Lumina.",
      ceb: "Paspas nga printing, photocopy, ug tarpaulin layout sulod sa Lumina."
    },
    variations: [
      { id: "v-srv-1", label: "Black & White Print (10 pages)", price: 30, stock: 99, status: "Available", isVariableWeight: false },
      { id: "v-srv-2", label: "Colored Document Print (10 pages)", price: 80, stock: 99, status: "Available", isVariableWeight: false },
      { id: "v-srv-3", label: "Birthday Tarpaulin Layout + Print (3x4ft)", price: 280, stock: 20, status: "Available", isVariableWeight: false }
    ]
  }
];

const INITIAL_BOOKINGS = [
  {
    id: "EZB-000001",
    customerId: "EZC-000001",
    customerName: "Maria Clara Santos",
    phone: "0917-452-8810",
    vehicleType: "Bao-Bao (Electric / Bajaj)",
    pickup: "Lumina – Taguibo Phase 2, Blk 14 Lot 8",
    destination: "Robinsons Place Butuan",
    dateTime: "Dec 2, 2026 – 4:30 PM",
    passengers: 2,
    cargo: "2 grocery eco-bags",
    status: "Confirmed"
  }
];

const INITIAL_SERVICE_REQUESTS = [
  {
    id: "EZSR-000001",
    customerId: "EZC-000001",
    customerName: "Maria Clara Santos",
    phone: "0917-452-8810",
    type: "Water Bill Payment Assistance",
    details: "Phase 2, Blk 14 Lot 8 • Due: Dec 5 • Bill: ₱640 + ₱25 Fee",
    totalAmount: 665,
    status: "Pending"
  }
];

const INITIAL_INQUIRIES = [
  {
    id: "EZI-000001",
    customerId: "EZC-000001",
    customerName: "Maria Clara Santos",
    subject: "Morning Water Refill Schedule",
    message: "What time does the morning water jug collection pass by Phase 2?",
    status: "Open"
  }
];

const INITIAL_ORDERS = [
  {
    id: "EZO-000001",
    customerId: "EZC-000001",
    customerName: "Maria Clara Santos",
    customerPhone: "0917-452-8810",
    city: "Butuan City",
    subdivision: "Lumina – Taguibo",
    phase: "2",
    block: "14",
    lot: "8",
    landmark: "Green gate near basketball court",
    status: "Confirmed",
    createdAt: "Dec 2, 2026 • 10:15 AM",
    paymentMethod: "Cash – Need Change",
    cashGiven: 1000,
    changeDue: 385,
    gcashRef: null,
    paymentVerified: false,
    deliveryFee: 25,
    items: [
      {
        productId: "PROD-01",
        productName: {
          en: "Fresh Farm Eggs",
          tl: "Sariwang Itlog",
          ceb: "Lab-as nga Itlog"
        },
        variationLabel: "Large – Full Tray (30 pcs)",
        supplierId: "EZS-000001",
        supplierName: "Taguibo Fresh Farm & Mart",
        qty: 1,
        unitPrice: 245,
        isVariableWeight: false,
        weightConfirmed: true,
        supplierStatus: "Ready for Collection",
        adminCollected: false
      },
      {
        productId: "PROD-03",
        productName: {
          en: "Fresh Yellowfin Tuna",
          tl: "Sariwang Tambakol (Yellowfin)",
          ceb: "Lab-as nga Bariles (Yellowfin)"
        },
        variationLabel: "Body Steak Cut (~1 kg est.)",
        supplierId: "EZS-000002",
        supplierName: "Butuan Bay Catch & Meats",
        qty: 1,
        unitPrice: 340,
        isVariableWeight: true,
        weightConfirmed: false,
        supplierStatus: "Preparing",
        adminCollected: false
      }
    ]
  }
];

const INITIAL_ALERT_TEMPLATES = [
  {
    id: "TPL-01",
    event: "New Order",
    enabled: true,
    title: {
      en: "New Combined Order!",
      tl: "Bagong Pinagsamang Order!",
      ceb: "Bag-ong Hiniusa nga Order!"
    },
    body: {
      en: "Customer placed a new subdivision order ready for review.",
      tl: "Nag-order ang mamimili. Suriin at kumpirmahin na.",
      ceb: "Nag-order ang mamamalit. Susiha ug kumpirmaha na."
    }
  },
  {
    id: "TPL-02",
    event: "New Booking",
    enabled: true,
    title: {
      en: "New Ride Booking!",
      tl: "Bagong Booking ng Sakay!",
      ceb: "Bag-ong Booking sa Sakay!"
    },
    body: {
      en: "A subdivision resident requested a ride pickup.",
      tl: "May residente na nag-book ng sakay.",
      ceb: "Naay residente nga nag-book og sakay."
    }
  },
  {
    id: "TPL-03",
    event: "New Service",
    enabled: true,
    title: {
      en: "New Community Service Request!",
      tl: "Bagong Hiling na Serbisyo!",
      ceb: "Bag-ong Hangyo nga Serbisyo!"
    },
    body: {
      en: "Water bill assistance or community errand submitted.",
      tl: "May bagong hiling para sa bayad-tubig o pasuyo.",
      ceb: "Naay bag-ong hangyo para sa bayad-tubig o sugo."
    }
  },
  {
    id: "TPL-04",
    event: "New Product",
    enabled: true,
    title: {
      en: "New Supplier Product for Approval!",
      tl: "Bagong Produkto ng Supplier!",
      ceb: "Bag-ong Produkto sa Supplier!"
    },
    body: {
      en: "A supplier submitted a new item awaiting Admin approval.",
      tl: "Nagpasa ng bagong produkto ang supplier para aprubahan.",
      ceb: "Nagpasa og bag-ong produkto ang supplier para aprubahan."
    }
  },
  {
    id: "TPL-05",
    event: "New Inquiry",
    enabled: true,
    title: {
      en: "New Customer Inquiry!",
      tl: "Bagong Tanong ng Mamimili!",
      ceb: "Bag-ong Pangutana sa Mamamalit!"
    },
    body: {
      en: "A customer sent a message to eZBai Admin.",
      tl: "May nagpadala ng tanong sa eZBai Admin.",
      ceb: "Naay nagpadala og pangutana sa eZBai Admin."
    }
  }
];

// ============================================================================
// 3. MAIN APPLICATION COMPONENT
// ============================================================================
const STORAGE_SESSION_KEY = "ezbai_saved_user_id_v1";
const STORAGE_USERS_KEY = "ezbai_saved_users_v1";
const STORAGE_LANG_KEY = "ezbai_saved_lang_v1";

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_LANG_KEY) || "en";
    } catch {
      return "en";
    }
  });

  const [users, setUsers] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_USERS_KEY);
      return saved ? JSON.parse(saved) : INITIAL_USERS;
    } catch {
      return INITIAL_USERS;
    }
  });

  const [loggedInUserId, setLoggedInUserId] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_SESSION_KEY) || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {}
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
    } catch {}
  }, [users]);

  useEffect(() => {
    try {
      if (loggedInUserId) {
        localStorage.setItem(STORAGE_SESSION_KEY, loggedInUserId);
      } else {
        localStorage.removeItem(STORAGE_SESSION_KEY);
      }
    } catch {}
  }, [loggedInUserId]);

  const currentUser = useMemo(
    () => users.find((u) => u.id === loggedInUserId) || null,
    [users, loggedInUserId]
  );

  const activeRole = currentUser?.role || null;

  const [selectedCity, setSelectedCity] = useState("Butuan City");
  const [selectedSubdivision, setSelectedSubdivision] = useState("Lumina – Taguibo");
  const [pendingLocation, setPendingLocation] = useState(null);

  const [customerTab, setCustomerTab] = useState("market");
  const [supplierTab, setSupplierTab] = useState("dashboard");
  const [adminTab, setAdminTab] = useState("orders");

  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [bag, setBag] = useState([]);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [serviceRequests, setServiceRequests] = useState(INITIAL_SERVICE_REQUESTS);
  const [inquiries, setInquiries] = useState(INITIAL_INQUIRIES);
  const [alertTemplates, setAlertTemplates] = useState(INITIAL_ALERT_TEMPLATES);
  const [notifications, setNotifications] = useState([
    {
      id: "NOTIF-101",
      event: "New Product",
      refId: "PROD-08",
      actorName: "Taguibo Fresh Farm & Mart (EZS-000001)",
      detail: "Lakatan Bananas (1 Hand) – ₱95",
      targetRole: "Admin",
      targetTab: "approvals",
      read: false,
      time: "10m ago"
    },
    {
      id: "NOTIF-100",
      event: "New Order",
      refId: "EZO-000001",
      actorName: "Maria Clara Santos (EZC-000001)",
      detail: "2 items • ₱615 • Cash – Need Change",
      targetRole: "Admin",
      targetTab: "orders",
      read: false,
      time: "22m ago"
    }
  ]);

  const [selectedProductModal, setSelectedProductModal] = useState(null);
  const [bagDrawerOpen, setBagDrawerOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [notifDrawerOpen, setNotifDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  const getLocalizedText = (obj) => {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return (obj[lang] && obj[lang].trim()) || obj.en || Object.values(obj)[0] || "";
  };

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const pushAdminNotification = (eventType, refId, actorName, detail, targetTab) => {
    const tpl = alertTemplates.find((item) => item.event === eventType);
    if (tpl && !tpl.enabled) return;
    const newNotif = {
      id: `NOTIF-${Date.now()}`,
      event: eventType,
      refId,
      actorName,
      detail,
      targetRole: "Admin",
      targetTab,
      read: false,
      time: "Just now"
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const handleSubdivisionChange = (newCity, newSub) => {
    if (newCity === selectedCity && newSub === selectedSubdivision) return;
    if (bag.length > 0) {
      setPendingLocation({ city: newCity, subdivision: newSub });
    } else {
      setSelectedCity(newCity);
      setSelectedSubdivision(newSub);
    }
  };

  const confirmSubdivisionSwitch = () => {
    if (!pendingLocation) return;
    setBag([]);
    setSelectedCity(pendingLocation.city);
    setSelectedSubdivision(pendingLocation.subdivision);
    setPendingLocation(null);
  };

  const handleAddToBag = (product, variation, qty) => {
    if (product.approvalStatus !== "Approved" || variation.status !== "Available") return;
    const key = `${product.id}__${variation.id}`;
    setBag((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          variationId: variation.id,
          qty
        }
      ];
    });
    setSelectedProductModal(null);
    triggerToast(t.addedToBagToast);
  };

  const updateBagQty = (key, delta) => {
    setBag((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const enrichedBag = useMemo(() => {
    return bag
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        const variation = product?.variations.find((v) => v.id === item.variationId);
        if (!product || !variation) return null;
        return {
          ...item,
          product,
          variation,
          subtotal: variation.price * item.qty
        };
      })
      .filter(Boolean);
  }, [bag, products]);

  const bagTotalCount = enrichedBag.reduce((sum, item) => sum + item.qty, 0);
  const bagItemsSubtotal = enrichedBag.reduce((sum, item) => sum + item.subtotal, 0);
  const deliveryFee = bagItemsSubtotal > 0 ? 25 : 0;
  const bagGrandTotal = bagItemsSubtotal + deliveryFee;

  const bagBySupplier = useMemo(() => {
    const map = {};
    enrichedBag.forEach((item) => {
      const sid = item.product.supplierId;
      if (!map[sid]) {
        map[sid] = {
          supplierId: sid,
          supplierName: item.product.supplierName,
          items: []
        };
      }
      map[sid].items.push(item);
    });
    return Object.values(map);
  }, [enrichedBag]);

  const unreadNotifCount = notifications.filter((n) => !n.read).length;

  const myCustomerOrders = useMemo(
    () => (currentUser ? orders.filter((o) => o.customerId === currentUser.id) : []),
    [orders, currentUser]
  );
  const myCustomerBookings = useMemo(
    () => (currentUser ? bookings.filter((b) => b.customerId === currentUser.id) : []),
    [bookings, currentUser]
  );
  const myCustomerServiceRequests = useMemo(
    () =>
      currentUser
        ? serviceRequests.filter((sr) => sr.customerId === currentUser.id)
        : [],
    [serviceRequests, currentUser]
  );
  const myCustomerInquiries = useMemo(
    () =>
      currentUser ? inquiries.filter((inq) => inq.customerId === currentUser.id) : [],
    [inquiries, currentUser]
  );

  // ==========================================================================
  // FIRST-TIME LOGIN / REGISTER GATE
  // ==========================================================================
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-100 flex justify-center items-start sm:py-4 font-sans text-slate-800">
        <div className="w-full max-w-[430px] min-h-screen sm:min-h-[840px] bg-white sm:rounded-[34px] sm:shadow-2xl sm:border sm:border-slate-200 flex flex-col overflow-hidden">
          <div className="bg-emerald-950 text-white px-3.5 py-2 flex items-center justify-between gap-2 text-xs shrink-0">
            <div className="flex items-center gap-1.5 text-emerald-200 font-bold text-[11px]">
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
              <span>{t.languagePrompt}</span>
            </div>
            <div className="flex items-center gap-1">
              {[
                { code: "en", label: "English" },
                { code: "tl", label: "Tagalog" },
                { code: "ceb", label: "Bisaya" }
              ].map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={`px-2.5 py-1 rounded-full font-extrabold text-[11px] transition-all ${
                    lang === l.code
                      ? "bg-white text-emerald-950 shadow-sm"
                      : "bg-emerald-900/80 text-emerald-100 hover:bg-emerald-800"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <LoginOrRegisterScreen
            t={t}
            users={users}
            selectedCity={selectedCity}
            selectedSubdivision={selectedSubdivision}
            onLoginSuccess={(user) => {
              setLoggedInUserId(user.id);
              if (user.city) setSelectedCity(user.city);
              if (user.subdivision) setSelectedSubdivision(user.subdivision);
              setBag([]);
              triggerToast(`${t.loggedInAs}, ${user.name}! (${user.id})`);
            }}
            onRegisterSuccess={(newUser) => {
              setUsers((prev) => [newUser, ...prev]);
              setLoggedInUserId(newUser.id);
              setSelectedCity(newUser.city);
              setSelectedSubdivision(newUser.subdivision);
              setBag([]);
              triggerToast(`${t.loggedInAs}, ${newUser.name}! (${newUser.id})`);
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-start sm:py-4 font-sans text-slate-800">
      <div className="w-full max-w-[430px] min-h-screen sm:min-h-[840px] sm:max-h-[900px] bg-white sm:rounded-[34px] sm:shadow-2xl sm:border sm:border-slate-200 flex flex-col relative overflow-hidden">
        
        {/* TOP LANGUAGE BAR */}
        <div className="bg-emerald-950 text-white px-3.5 py-2 flex items-center justify-between gap-2 text-xs shrink-0 border-b border-emerald-900">
          <div className="flex items-center gap-1.5 text-emerald-200 font-bold text-[11px] shrink-0">
            <Globe className="w-3.5 h-3.5 text-emerald-400" />
            <span>{t.languagePrompt}</span>
          </div>
          <div className="flex items-center gap-1 flex-1 justify-end">
            {[
              { code: "en", label: "English" },
              { code: "tl", label: "Tagalog" },
              { code: "ceb", label: "Bisaya" }
            ].map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className={`px-2.5 py-1 rounded-full font-extrabold text-[11px] transition-all ${
                  lang === l.code
                    ? "bg-white text-emerald-950 shadow-sm"
                    : "bg-emerald-900/80 text-emerald-100 hover:bg-emerald-800"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {/* MAIN APP HEADER */}
        <header className="bg-white border-b border-slate-100 px-4 py-2.5 flex items-center justify-between shrink-0 z-20">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-white font-black text-lg shadow-md shadow-emerald-600/20 shrink-0">
              eZ
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h1 className="text-base font-extrabold tracking-tight text-slate-900 leading-none">
                  {t.appName}
                </h1>
                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                  {currentUser.id}
                </span>
              </div>
              <p className="text-xs font-extrabold text-emerald-800 truncate mt-0.5">
                {t.loggedInAs}, {currentUser.name}!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {activeRole === "Admin" && (
              <button
                onClick={() => setNotifDrawerOpen(true)}
                className="relative p-2.5 rounded-xl bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 transition-colors border border-slate-200/70"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadNotifCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center shadow animate-bounce">
                    {unreadNotifCount}
                  </span>
                )}
              </button>
            )}

            {activeRole === "Customer" && (
              <button
                onClick={() => setBagDrawerOpen(true)}
                className="relative px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition-colors shadow-sm shadow-emerald-600/25 flex items-center gap-1.5"
                aria-label="Shopping Bag"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="text-xs font-extrabold">Bag</span>
                {bagTotalCount > 0 && (
                  <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black flex items-center justify-center">
                    {bagTotalCount}
                  </span>
                )}
              </button>
            )}

            <button
              onClick={() => {
                setLoggedInUserId(null);
                setBag([]);
              }}
              className="px-2.5 py-2 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-rose-700 border border-slate-200 text-[11px] font-extrabold transition-colors"
            >
              {t.logoutBtn}
            </button>
          </div>
        </header>

        {/* TOAST FEEDBACK */}
        {toastMessage && (
          <div className="mx-4 mt-2 px-3.5 py-2.5 rounded-xl bg-emerald-800 text-white text-xs font-semibold flex items-center justify-between shadow-lg z-30">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
              <span>{toastMessage}</span>
            </div>
            <button onClick={() => setToastMessage(null)}>
              <X className="w-4 h-4 text-emerald-200" />
            </button>
          </div>
        )}

        {/* SCROLLABLE MAIN CONTENT AREA */}
        <main className="flex-1 overflow-y-auto pb-24 bg-slate-50/60">
          {activeRole === "Customer" && (
            <CustomerExperience
              t={t}
              lang={lang}
              setLang={setLang}
              getLocalizedText={getLocalizedText}
              selectedCity={selectedCity}
              selectedSubdivision={selectedSubdivision}
              onChangeSubdivision={handleSubdivisionChange}
              products={products}
              onOpenProduct={(prod) => setSelectedProductModal(prod)}
              customerTab={customerTab}
              setCustomerTab={setCustomerTab}
              orders={myCustomerOrders}
              bookings={myCustomerBookings}
              setBookings={setBookings}
              serviceRequests={myCustomerServiceRequests}
              setServiceRequests={setServiceRequests}
              inquiries={myCustomerInquiries}
              setInquiries={setInquiries}
              currentCustomer={currentUser}
              onLogout={() => {
                setLoggedInUserId(null);
                setBag([]);
              }}
              pushAdminNotification={pushAdminNotification}
              triggerToast={triggerToast}
            />
          )}

          {activeRole === "Supplier" && (
            <SupplierExperience
              t={t}
              getLocalizedText={getLocalizedText}
              supplierTab={supplierTab}
              currentSupplier={currentUser}
              onLogout={() => setLoggedInUserId(null)}
              products={products}
              setProducts={setProducts}
              orders={orders}
              setOrders={setOrders}
              pushAdminNotification={pushAdminNotification}
              triggerToast={triggerToast}
            />
          )}

          {activeRole === "Admin" && (
            <AdminExperience
              t={t}
              getLocalizedText={getLocalizedText}
              adminTab={adminTab}
              setAdminTab={setAdminTab}
              products={products}
              setProducts={setProducts}
              orders={orders}
              setOrders={setOrders}
              bookings={bookings}
              setBookings={setBookings}
              serviceRequests={serviceRequests}
              setServiceRequests={setServiceRequests}
              inquiries={inquiries}
              setInquiries={setInquiries}
              users={users}
              setUsers={setUsers}
              alertTemplates={alertTemplates}
              setAlertTemplates={setAlertTemplates}
              notifications={notifications}
              triggerToast={triggerToast}
            />
          )}
        </main>

        {/* BOTTOM NAVIGATION BAR */}
        <nav className="bg-white border-t border-slate-200 px-1.5 py-2 flex items-center justify-around shrink-0 z-20">
          {activeRole === "Customer" && (
            <>
              <NavButton
                active={customerTab === "market"}
                onClick={() => setCustomerTab("market")}
                icon={<Store className="w-5 h-5" />}
                label={t.navMarket}
              />
              <NavButton
                active={customerTab === "rides"}
                onClick={() => setCustomerTab("rides")}
                icon={<Car className="w-5 h-5" />}
                label={t.navRides}
              />
              <NavButton
                active={customerTab === "help"}
                onClick={() => setCustomerTab("help")}
                icon={<Wrench className="w-5 h-5" />}
                label={t.navHelp}
              />
              <NavButton
                active={customerTab === "orders"}
                onClick={() => setCustomerTab("orders")}
                icon={<ClipboardList className="w-5 h-5" />}
                label={t.navOrders}
                badge={myCustomerOrders.length}
              />
              <NavButton
                active={customerTab === "account"}
                onClick={() => setCustomerTab("account")}
                icon={<User className="w-5 h-5" />}
                label={t.navAccount}
              />
            </>
          )}

          {activeRole === "Supplier" && (
            <>
              <NavButton
                active={supplierTab === "dashboard"}
                onClick={() => setSupplierTab("dashboard")}
                icon={<Store className="w-5 h-5" />}
                label={t.navSupDash}
              />
              <NavButton
                active={supplierTab === "products"}
                onClick={() => setSupplierTab("products")}
                icon={<Package className="w-5 h-5" />}
                label={t.navSupProducts}
              />
              <NavButton
                active={supplierTab === "assigned"}
                onClick={() => setSupplierTab("assigned")}
                icon={<ClipboardList className="w-5 h-5" />}
                label={t.navSupOrders}
              />
            </>
          )}

          {activeRole === "Admin" && (
            <>
              <NavButton
                active={adminTab === "orders"}
                onClick={() => setAdminTab("orders")}
                icon={<Truck className="w-5 h-5" />}
                label={t.navAdmOrders}
                badge={orders.filter((o) => o.status !== "Completed").length}
              />
              <NavButton
                active={adminTab === "approvals"}
                onClick={() => setAdminTab("approvals")}
                icon={<ShieldCheck className="w-5 h-5" />}
                label={t.navAdmCatalog}
                badge={products.filter((p) => p.approvalStatus === "Pending Approval").length}
              />
              <NavButton
                active={adminTab === "services"}
                onClick={() => setAdminTab("services")}
                icon={<Wrench className="w-5 h-5" />}
                label={t.navAdmServices}
              />
              <NavButton
                active={adminTab === "users"}
                onClick={() => setAdminTab("users")}
                icon={<User className="w-5 h-5" />}
                label={t.navAdmUsers}
              />
              <NavButton
                active={adminTab === "alerts"}
                onClick={() => setAdminTab("alerts")}
                icon={<Bell className="w-5 h-5" />}
                label={t.navAdmAlerts}
              />
            </>
          )}
        </nav>

        {/* SUBDIVISION SWITCH WARNING */}
        {pendingLocation && (
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-5 w-full max-w-sm shadow-2xl border border-slate-100">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mb-3">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h3 className="text-base font-extrabold text-slate-900">
                {t.locationWarningTitle}
              </h3>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                {t.locationWarningMsg}
              </p>
              <div className="mt-4 flex gap-2.5">
                <button
                  onClick={() => setPendingLocation(null)}
                  className="flex-1 py-2.5 rounded-xl font-bold text-xs bg-slate-100 text-slate-700 hover:bg-slate-200"
                >
                  {t.cancel}
                </button>
                <button
                  onClick={confirmSubdivisionSwitch}
                  className="flex-1 py-2.5 rounded-xl font-bold text-xs bg-rose-600 text-white hover:bg-rose-700 shadow-sm"
                >
                  {t.confirmClearBag}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* PRODUCT VARIATION MODAL */}
        {selectedProductModal && (
          <ProductVariationModal
            t={t}
            product={selectedProductModal}
            getLocalizedText={getLocalizedText}
            onClose={() => setSelectedProductModal(null)}
            onAddToBag={handleAddToBag}
          />
        )}

        {/* SHOPPING BAG & CHECKOUT DRAWER */}
        {bagDrawerOpen && (
          <ShoppingBagDrawer
            t={t}
            getLocalizedText={getLocalizedText}
            enrichedBag={enrichedBag}
            bagBySupplier={bagBySupplier}
            bagItemsSubtotal={bagItemsSubtotal}
            deliveryFee={deliveryFee}
            bagGrandTotal={bagGrandTotal}
            selectedCity={selectedCity}
            selectedSubdivision={selectedSubdivision}
            currentCustomer={currentUser}
            updateBagQty={updateBagQty}
            checkoutOpen={checkoutOpen}
            setCheckoutOpen={setCheckoutOpen}
            onClose={() => {
              setBagDrawerOpen(false);
              setCheckoutOpen(false);
            }}
            onSubmitOrder={(newOrder) => {
              setOrders((prev) => [newOrder, ...prev]);
              setBag([]);
              setCheckoutOpen(false);
              setBagDrawerOpen(false);
              setCustomerTab("orders");
              pushAdminNotification(
                "New Order",
                newOrder.id,
                `${newOrder.customerName} (${newOrder.customerId})`,
                `${newOrder.items.length} items • ₱${
                  newOrder.items.reduce((s, i) => s + i.unitPrice * i.qty, 0) +
                  newOrder.deliveryFee
                } • ${newOrder.paymentMethod}`,
                "orders"
              );
              triggerToast(`${t.orderSuccessTitle} (${newOrder.id})`);
            }}
          />
        )}

        {/* LIVE ADMIN NOTIFICATIONS DRAWER */}
        {notifDrawerOpen && activeRole === "Admin" && (
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex flex-col justify-end">
            <div className="bg-white rounded-t-3xl p-5 max-h-[82%] flex flex-col shadow-2xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-base font-extrabold text-slate-900">
                  {t.notificationsDrawerTitle}
                </h3>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      setNotifications((prev) =>
                        prev.map((n) => ({ ...n, read: true }))
                      )
                    }
                    className="text-xs font-bold text-emerald-700"
                  >
                    {t.markAllRead}
                  </button>
                  <button
                    onClick={() => setNotifDrawerOpen(false)}
                    className="p-1.5 rounded-full bg-slate-100 text-slate-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="overflow-y-auto divide-y divide-slate-100 mt-2">
                {notifications.length === 0 ? (
                  <p className="text-xs text-slate-400 text-center py-8">
                    {t.noNotifications}
                  </p>
                ) : (
                  notifications.map((n) => {
                    const tpl = alertTemplates.find((item) => item.event === n.event);
                    const localizedTitle = tpl
                      ? getLocalizedText(tpl.title)
                      : n.event;
                    const localizedBody = tpl
                      ? getLocalizedText(tpl.body)
                      : n.detail;

                    return (
                      <button
                        key={n.id}
                        onClick={() => {
                          setNotifications((prev) =>
                            prev.map((item) =>
                              item.id === n.id ? { ...item, read: true } : item
                            )
                          );
                          if (n.targetTab) setAdminTab(n.targetTab);
                          setNotifDrawerOpen(false);
                        }}
                        className={`w-full text-left py-3 px-2 rounded-xl transition-colors flex items-start justify-between gap-2 ${
                          n.read ? "opacity-65" : "bg-emerald-50/50"
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-1.5">
                            {!n.read && (
                              <span className="w-2 h-2 rounded-full bg-rose-500" />
                            )}
                            <span className="text-xs font-extrabold text-slate-900">
                              {localizedTitle}
                            </span>
                            <span className="text-[10px] font-bold text-emerald-700">
                              ({n.refId})
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 mt-0.5">
                            {localizedBody}
                          </p>
                          <p className="text-[11px] font-semibold text-slate-800 mt-0.5">
                            {n.actorName} — {n.detail}
                          </p>
                        </div>
                        <span className="text-[10px] text-slate-400 shrink-0">
                          {n.time}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function NavButton({ active, onClick, icon, label, badge }) {
  return (
    <button
      onClick={onClick}
      className={`relative flex flex-col items-center justify-center py-1 px-2 rounded-xl min-w-[60px] transition-all ${
        active
          ? "text-emerald-700 bg-emerald-50 font-extrabold"
          : "text-slate-500 hover:text-slate-800 font-medium"
      }`}
    >
      <div className="relative">
        {icon}
        {badge > 0 && (
          <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-emerald-600 text-white text-[9px] font-bold flex items-center justify-center">
            {badge}
          </span>
        )}
      </div>
      <span className="text-[11px] mt-1 leading-tight">{label}</span>
    </button>
  );
}

// ============================================================================
// 4. CUSTOMER EXPERIENCE (MARKETPLACE, SERVICES, ORDERS, ACCOUNT)
// ============================================================================
function CustomerExperience({
  t,
  lang,
  setLang,
  getLocalizedText,
  selectedCity,
  selectedSubdivision,
  onChangeSubdivision,
  products,
  onOpenProduct,
  customerTab,
  orders,
  bookings,
  setBookings,
  serviceRequests,
  setServiceRequests,
  inquiries,
  setInquiries,
  currentCustomer,
  onLogout,
  pushAdminNotification,
  triggerToast
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const subdivisionProducts = useMemo(() => {
    return products.filter((p) => {
      if (p.approvalStatus !== "Approved") return false;
      if (p.city !== selectedCity || p.subdivision !== selectedSubdivision) return false;
      const hasDisplayableVar = p.variations.some((v) => v.status !== "Not Available");
      if (!hasDisplayableVar) return false;

      if (selectedCategory !== "All" && p.category !== selectedCategory) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchEn = p.name.en?.toLowerCase().includes(q);
        const matchTl = p.name.tl?.toLowerCase().includes(q);
        const matchCeb = p.name.ceb?.toLowerCase().includes(q);
        return matchEn || matchTl || matchCeb;
      }
      return true;
    });
  }, [products, selectedCity, selectedSubdivision, selectedCategory, searchQuery]);

  if (customerTab === "market") {
    return (
      <div className="p-3.5 space-y-3.5">
        <div className="bg-white rounded-2xl p-3 border border-slate-200/80 shadow-2xs">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 uppercase tracking-wider mb-2">
            <MapPin className="w-3.5 h-3.5" />
            <span>
              {t.city} & {t.subdivision}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <select
              value={selectedCity}
              onChange={(e) => {
                const newCity = e.target.value;
                const firstSub = LOCATIONS[newCity][0];
                onChangeSubdivision(newCity, firstSub);
              }}
              className="w-full text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-slate-800 focus:outline-none focus:border-emerald-500"
            >
              {Object.keys(LOCATIONS).map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>

            <select
              value={selectedSubdivision}
              onChange={(e) => onChangeSubdivision(selectedCity, e.target.value)}
              className="w-full text-xs font-bold bg-emerald-50 border border-emerald-200 rounded-xl px-2.5 py-2 text-emerald-900 focus:outline-none focus:border-emerald-500"
            >
              {(LOCATIONS[selectedCity] || []).map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 p-3.5 text-white shadow-md shadow-emerald-600/15 relative overflow-hidden">
          <div className="relative z-10">
            <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full mb-1">
              {selectedSubdivision}
            </span>
            <h2 className="text-sm font-extrabold leading-snug">
              {t.promoBannerTitle}
            </h2>
            <p className="text-[11px] text-emerald-50 mt-0.5 leading-relaxed">
              {t.promoBannerSub}
            </p>
          </div>
          <Sparkles className="w-16 h-16 text-white/10 absolute -right-2 -bottom-2" />
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {[
            { id: "All", label: t.allCategories },
            { id: "Consumables", label: t.catConsumables },
            { id: "Services", label: t.catServices }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2">
          {subdivisionProducts.map((product) => {
            const visibleVars = product.variations.filter(
              (v) => v.status !== "Not Available"
            );
            const hasAvailable = visibleVars.some((v) => v.status === "Available");
            const isComingSoon =
              !hasAvailable && visibleVars.some((v) => v.status === "Coming Soon");
            const minPrice = Math.min(...visibleVars.map((v) => v.price));

            return (
              <button
                key={product.id}
                onClick={() => onOpenProduct(product)}
                className="bg-white rounded-2xl border border-slate-200/90 p-2 flex flex-col text-left shadow-2xs hover:border-emerald-400 active:scale-[0.98] transition-all relative overflow-hidden"
              >
                <div
                  className={`w-full aspect-square rounded-xl bg-gradient-to-br ${product.bgGradient} flex items-center justify-center text-3xl mb-1.5 relative overflow-hidden`}
                >
                  {product.mainPhotoUrl ? (
                    <img
                      src={product.mainPhotoUrl}
                      alt={getLocalizedText(product.name)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>{product.emoji}</span>
                  )}
                  <span
                    className={`absolute top-1 left-1 right-1 text-center text-[8px] font-extrabold uppercase tracking-tight px-1 py-0.5 rounded-md shadow-2xs truncate ${
                      hasAvailable
                        ? "bg-emerald-600 text-white"
                        : isComingSoon
                        ? "bg-amber-500 text-white"
                        : "bg-slate-600 text-white"
                    }`}
                  >
                    {hasAvailable
                      ? t.statusAvailable
                      : isComingSoon
                      ? t.statusComingSoon
                      : t.statusOutOfStock}
                  </span>
                </div>

                <h3 className="text-[11px] font-extrabold text-slate-900 leading-tight line-clamp-2 min-h-[28px]">
                  {getLocalizedText(product.name)}
                </h3>

                <div className="mt-auto pt-1.5 flex flex-col gap-1 w-full">
                  <div>
                    <span className="text-[9px] text-slate-400 block leading-none">
                      {t.startingAt}
                    </span>
                    <span className="text-xs font-black text-emerald-700">
                      ₱{minPrice}
                    </span>
                  </div>
                  <span
                    className={`w-full py-1 rounded-lg text-center text-[10px] font-extrabold ${
                      hasAvailable
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {t.tapToChoose}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (customerTab === "rides") {
    return (
      <BookRideScreen
        t={t}
        selectedSubdivision={selectedSubdivision}
        currentCustomer={currentCustomer}
        bookings={bookings}
        setBookings={setBookings}
        pushAdminNotification={pushAdminNotification}
        triggerToast={triggerToast}
      />
    );
  }

  if (customerTab === "help") {
    return (
      <CommunityHelpHub
        t={t}
        currentCustomer={currentCustomer}
        serviceRequests={serviceRequests}
        setServiceRequests={setServiceRequests}
        inquiries={inquiries}
        setInquiries={setInquiries}
        pushAdminNotification={pushAdminNotification}
        triggerToast={triggerToast}
      />
    );
  }

  if (customerTab === "orders") {
    return (
      <CustomerOrdersAndHistory
        t={t}
        getLocalizedText={getLocalizedText}
        orders={orders}
        bookings={bookings}
        serviceRequests={serviceRequests}
        inquiries={inquiries}
      />
    );
  }

  return (
    <div className="p-4 space-y-4">
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 font-black text-lg flex items-center justify-center">
              {currentCustomer?.name?.slice(0, 2).toUpperCase() || "EZ"}
            </div>
            <div>
              <span className="text-[11px] font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                {currentCustomer?.id}
              </span>
              <h2 className="text-base font-extrabold text-slate-900 mt-0.5">
                {currentCustomer?.name}
              </h2>
              <p className="text-xs text-slate-500">
                {currentCustomer?.contactType || "Phone"}: {currentCustomer?.phone}
              </p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="px-3 py-2 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-xs font-extrabold"
          >
            {t.logoutBtn}
          </button>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 text-xs space-y-1">
          <span className="text-slate-400 font-semibold block">
            {t.savedAddress}
          </span>
          <p className="font-bold text-slate-800">
            {currentCustomer?.address}, {selectedSubdivision}, {selectedCity}
          </p>
        </div>

        <div className="mt-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 flex items-center gap-2">
          <Lock className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>{t.privacyBanner}</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs space-y-3">
        <div className="flex items-center gap-2">
          <Globe className="w-5 h-5 text-emerald-600" />
          <h3 className="text-sm font-extrabold text-slate-900">
            {t.chooseLanguage}
          </h3>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[
            { code: "en", name: "English" },
            { code: "tl", name: "Tagalog" },
            { code: "ceb", name: "Bisaya" }
          ].map((item) => (
            <button
              key={item.code}
              onClick={() => setLang(item.code)}
              className={`py-3 px-2 rounded-xl border text-center transition-all ${
                lang === item.code
                  ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              <span className="text-xs font-extrabold block">{item.name}</span>
            </button>
          ))}
        </div>

        <p className="text-[11px] text-slate-500 leading-relaxed bg-slate-50 p-2.5 rounded-xl">
          {t.savedLanguageNote}
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// PRODUCT VARIATION & ADD TO BAG MODAL
// ============================================================================
function ProductVariationModal({
  t,
  product,
  getLocalizedText,
  onClose,
  onAddToBag
}) {
  const visibleVariations = product.variations.filter(
    (v) => v.status !== "Not Available"
  );
  const firstAvailable =
    visibleVariations.find((v) => v.status === "Available") ||
    visibleVariations[0];
  const [selectedVarId, setSelectedVarId] = useState(firstAvailable?.id);
  const minQty = product.minOrderQty || 1;
  const [qty, setQty] = useState(minQty);

  const selectedVar =
    visibleVariations.find((v) => v.id === selectedVarId) || firstAvailable;
  const canOrder = selectedVar && selectedVar.status === "Available";
  const showWeightWarning =
    product.isVariableWeight || selectedVar?.isVariableWeight;

  return (
    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex flex-col justify-end">
      <div className="bg-white rounded-t-3xl p-5 max-h-[88%] overflow-y-auto shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${product.bgGradient} flex items-center justify-center text-4xl shrink-0 overflow-hidden`}
            >
              {product.mainPhotoUrl ? (
                <img
                  src={product.mainPhotoUrl}
                  alt={getLocalizedText(product.name)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span>{product.emoji}</span>
              )}
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                {t.soldBy}: {product.supplierName}
              </span>
              <h3 className="text-lg font-extrabold text-slate-900 mt-1 leading-tight">
                {getLocalizedText(product.name)}
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {t.unitLabel}: <strong>{product.unit || "Pack"}</strong> •{" "}
                {t.minOrderLabel}: <strong>{minQty}</strong>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-100 text-slate-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {product.extraPhotoUrls && product.extraPhotoUrls.length > 0 && (
          <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
            {product.extraPhotoUrls.map((url, i) => (
              <img
                key={i}
                src={url}
                alt="Extra"
                className="w-14 h-14 rounded-xl object-cover border border-slate-200 shrink-0"
              />
            ))}
          </div>
        )}

        <p className="text-xs text-slate-600 mt-3 leading-relaxed">
          {getLocalizedText(product.description)}
        </p>

        {showWeightWarning && (
          <div className="mt-3 p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 font-medium flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>{t.variableWeightNote}</span>
          </div>
        )}

        <div className="mt-4">
          <label className="text-xs font-extrabold text-slate-800 block mb-2">
            {t.selectVariation}
          </label>
          <div className="space-y-2">
            {visibleVariations.map((v) => {
              const isSelected = v.id === selectedVar?.id;
              const isAvail = v.status === "Available";
              return (
                <button
                  key={v.id}
                  onClick={() => setSelectedVarId(v.id)}
                  className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                    isSelected
                      ? "border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600"
                      : "border-slate-200 bg-white hover:bg-slate-50"
                  }`}
                >
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">
                      {v.label}
                    </span>
                    <span
                      className={`text-[10px] font-bold inline-block mt-0.5 px-1.5 py-0.5 rounded ${
                        isAvail
                          ? "bg-emerald-100 text-emerald-800"
                          : v.status === "Coming Soon"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      {v.status === "Available"
                        ? `${t.statusAvailable} (${v.stock} left)`
                        : v.status === "Coming Soon"
                        ? t.statusComingSoon
                        : t.statusOutOfStock}
                    </span>
                  </div>
                  <span className="text-sm font-black text-emerald-700">
                    ₱{v.price}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-3">
          {canOrder ? (
            <>
              <div className="flex items-center bg-slate-100 rounded-xl p-1">
                <button
                  onClick={() => setQty((q) => Math.max(minQty, q - 1))}
                  className="w-9 h-9 rounded-lg bg-white text-slate-800 flex items-center justify-center shadow-2xs"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-9 text-center text-sm font-extrabold">
                  {qty}
                </span>
                <button
                  onClick={() =>
                    setQty((q) => Math.min(selectedVar.stock || 99, q + 1))
                  }
                  className="w-9 h-9 rounded-lg bg-white text-slate-800 flex items-center justify-center shadow-2xs"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={() => onAddToBag(product, selectedVar, qty)}
                className="flex-1 py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {t.addToCart} • ₱{selectedVar.price * qty}
                </span>
              </button>
            </>
          ) : (
            <div className="w-full py-3.5 px-4 rounded-xl bg-slate-200 text-slate-600 font-bold text-xs text-center">
              {selectedVar?.status === "Coming Soon"
                ? t.cannotOrderComingSoon
                : t.cannotOrderOutOfStock}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5. SUPPLIER EXPERIENCE (EZS-000001) – PRODUCTS & SERVICES BUILDER
// ============================================================================
const SAMPLE_PHOTO_PRESETS = [
  { label: "Eggs", emoji: "🥚", bg: "from-amber-50 to-orange-100" },
  { label: "Rice", emoji: "🌾", bg: "from-yellow-50 to-amber-100" },
  { label: "Fish", emoji: "🐟", bg: "from-sky-50 to-blue-100" },
  { label: "Pork", emoji: "🥩", bg: "from-rose-50 to-red-100" },
  { label: "Chicken", emoji: "🍗", bg: "from-orange-50 to-amber-100" },
  { label: "Water", emoji: "💧", bg: "from-cyan-50 to-sky-100" },
  { label: "Printing", emoji: "🖨️", bg: "from-indigo-50 to-sky-100" },
  { label: "Service", emoji: "🛠️", bg: "from-emerald-50 to-teal-100" }
];

function SupplierExperience({
  t,
  getLocalizedText,
  supplierTab,
  currentSupplier,
  onLogout,
  products,
  setProducts,
  orders,
  setOrders,
  pushAdminNotification,
  triggerToast
}) {
  const myProducts = products.filter((p) => p.supplierId === currentSupplier.id);

  const myAssignedOrders = useMemo(() => {
    return orders
      .map((order) => {
        const myItems = order.items.filter(
          (i) => i.supplierId === currentSupplier.id
        );
        if (myItems.length === 0) return null;
        return {
          orderId: order.id,
          createdAt: order.createdAt,
          orderStatus: order.status,
          items: myItems
        };
      })
      .filter(Boolean);
  }, [orders, currentSupplier.id]);

  const [showNewForm, setShowNewForm] = useState(false);
  const [nameEn, setNameEn] = useState("");
  const [nameTl, setNameTl] = useState("");
  const [nameCeb, setNameCeb] = useState("");
  const [descEn, setDescEn] = useState("");
  const [descTl, setDescTl] = useState("");
  const [descCeb, setDescCeb] = useState("");
  const [category, setCategory] = useState("Consumables");
  const [unit, setUnit] = useState("Tray");
  const [minOrderQty, setMinOrderQty] = useState("1");

  const [selectedPreset, setSelectedPreset] = useState(SAMPLE_PHOTO_PRESETS[0]);
  const [mainPhotoUrl, setMainPhotoUrl] = useState(null);
  const [extraPhotoUrls, setExtraPhotoUrls] = useState([]);

  const [draftVariations, setDraftVariations] = useState([
    {
      id: "draft-1",
      label: "",
      price: "",
      stock: "10",
      isVariableWeight: false
    }
  ]);

  const handleMainPhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setMainPhotoUrl(url);
    }
  };

  const handleExtraPhotoUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      const urls = files.map((f) => URL.createObjectURL(f));
      setExtraPhotoUrls((prev) => [...prev, ...urls]);
    }
  };

  const addDraftVariationRow = () => {
    setDraftVariations((prev) => [
      ...prev,
      {
        id: `draft-${Date.now()}`,
        label: "",
        price: "",
        stock: "10",
        isVariableWeight: false
      }
    ]);
  };

  const updateDraftVariation = (id, field, value) => {
    setDraftVariations((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  const removeDraftVariation = (id) => {
    if (draftVariations.length <= 1) return;
    setDraftVariations((prev) => prev.filter((row) => row.id !== id));
  };

  const handleCreateProduct = (e) => {
    e.preventDefault();
    const validVars = draftVariations.filter(
      (v) => v.label.trim() && Number(v.price) > 0
    );
    if (!nameEn.trim() || validVars.length === 0) return;

    const newId = `PROD-${String(products.length + 1).padStart(2, "0")}`;
    const anyVariableWeight = validVars.some((v) => v.isVariableWeight);

    const newProd = {
      id: newId,
      supplierId: currentSupplier.id,
      supplierName: currentSupplier.name,
      city: currentSupplier.city,
      subdivision: currentSupplier.subdivision,
      category,
      unit: unit.trim() || "Pack",
      minOrderQty: Math.max(1, Number(minOrderQty) || 1),
      approvalStatus: "Pending Approval",
      isVariableWeight: anyVariableWeight,
      emoji: selectedPreset.emoji,
      mainPhotoUrl,
      extraPhotoUrls,
      bgGradient: selectedPreset.bg,
      name: {
        en: nameEn.trim(),
        tl: nameTl.trim(),
        ceb: nameCeb.trim()
      },
      description: {
        en: descEn.trim() || nameEn.trim(),
        tl: descTl.trim(),
        ceb: descCeb.trim()
      },
      variations: validVars.map((v, index) => ({
        id: `v-${Date.now()}-${index}`,
        label: v.label.trim(),
        price: Number(v.price),
        stock: Math.max(0, Number(v.stock) || 0),
        status: "Available",
        isVariableWeight: v.isVariableWeight
      }))
    };

    setProducts((prev) => [newProd, ...prev]);
    pushAdminNotification(
      "New Product",
      newId,
      `${currentSupplier.name} (${currentSupplier.id})`,
      `${nameEn.trim()} (${validVars.length} options)`,
      "approvals"
    );

    setNameEn("");
    setNameTl("");
    setNameCeb("");
    setDescEn("");
    setDescTl("");
    setDescCeb("");
    setMainPhotoUrl(null);
    setExtraPhotoUrls([]);
    setDraftVariations([
      { id: "draft-1", label: "", price: "", stock: "10", isVariableWeight: false }
    ]);
    setShowNewForm(false);
    triggerToast(`${t.statusPending}: ${newProd.name.en}`);
  };

  const updateSupplierItemStatus = (orderId, productId, newItemStatus) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        return {
          ...o,
          items: o.items.map((item) =>
            item.supplierId === currentSupplier.id && item.productId === productId
              ? { ...item, supplierStatus: newItemStatus }
              : item
          )
        };
      })
    );
    triggerToast(`${orderId}: ${newItemStatus}`);
  };

  if (supplierTab === "dashboard") {
    return (
      <div className="p-4 space-y-4">
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-[11px] font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                {currentSupplier.id}
              </span>
              <h2 className="text-lg font-extrabold text-slate-900 mt-1">
                {currentSupplier.name}
              </h2>
              <p className="text-xs text-slate-500">
                {currentSupplier.contactPerson || currentSupplier.name} • {currentSupplier.phone}
              </p>
            </div>
            <button
              onClick={onLogout}
              className="px-3 py-1.5 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-xs font-extrabold"
            >
              {t.logoutBtn}
            </button>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">{t.approvedArea}:</span>
            <span className="font-bold text-emerald-800">
              {currentSupplier.subdivision}, {currentSupplier.city}
            </span>
          </div>
          <div className="mt-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>{t.privacyBanner}</span>
          </div>
        </div>

        {/* Two Dedicated Buttons: Post a Product & Post a Service */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            onClick={() => {
              setCategory("Consumables");
              setUnit("Tray");
              setSelectedPreset(SAMPLE_PHOTO_PRESETS[0]);
              setShowNewForm(true);
            }}
            className="py-3.5 px-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-md shadow-emerald-600/20 flex items-center justify-center text-center"
          >
            <span>{t.addNewProductBtn}</span>
          </button>
          <button
            onClick={() => {
              setCategory("Services");
              setUnit("Service / Job");
              setSelectedPreset(SAMPLE_PHOTO_PRESETS[7]);
              setShowNewForm(true);
            }}
            className="py-3.5 px-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs shadow-md shadow-indigo-600/20 flex items-center justify-center text-center"
          >
            <span>{t.addNewServiceBtn}</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-2xl p-4 border border-slate-200">
            <span className="text-xs text-slate-500 font-semibold">
              {t.activeProducts}
            </span>
            <p className="text-2xl font-black text-slate-900 mt-1">
              {myProducts.length}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-slate-200">
            <span className="text-xs text-slate-500 font-semibold">
              {t.assignedTasks}
            </span>
            <p className="text-2xl font-black text-emerald-700 mt-1">
              {myAssignedOrders.length}
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-950 leading-relaxed">
          {t.supplierRuleNotice}
        </div>

        {showNewForm && (
          <SupplierProductCreatorModal
            t={t}
            onClose={() => setShowNewForm(false)}
            onSubmit={handleCreateProduct}
            nameEn={nameEn}
            setNameEn={setNameEn}
            nameTl={nameTl}
            setNameTl={setNameTl}
            nameCeb={nameCeb}
            setNameCeb={setNameCeb}
            descEn={descEn}
            setDescEn={setDescEn}
            descTl={descTl}
            setDescTl={setDescTl}
            descCeb={descCeb}
            setDescCeb={setDescCeb}
            category={category}
            setCategory={setCategory}
            unit={unit}
            setUnit={setUnit}
            minOrderQty={minOrderQty}
            setMinOrderQty={setMinOrderQty}
            selectedPreset={selectedPreset}
            setSelectedPreset={setSelectedPreset}
            mainPhotoUrl={mainPhotoUrl}
            setMainPhotoUrl={setMainPhotoUrl}
            handleMainPhotoUpload={handleMainPhotoUpload}
            extraPhotoUrls={extraPhotoUrls}
            setExtraPhotoUrls={setExtraPhotoUrls}
            handleExtraPhotoUpload={handleExtraPhotoUpload}
            draftVariations={draftVariations}
            addDraftVariationRow={addDraftVariationRow}
            updateDraftVariation={updateDraftVariation}
            removeDraftVariation={removeDraftVariation}
          />
        )}
      </div>
    );
  }

  if (supplierTab === "products") {
    return (
      <div className="p-4 space-y-4">
        <div className="space-y-2">
          <h2 className="text-base font-extrabold text-slate-900">
            {t.activeProducts} ({myProducts.length})
          </h2>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                setCategory("Consumables");
                setUnit("Tray");
                setSelectedPreset(SAMPLE_PHOTO_PRESETS[0]);
                setShowNewForm(true);
              }}
              className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm"
            >
              {t.addNewProductBtn}
            </button>
            <button
              onClick={() => {
                setCategory("Services");
                setUnit("Service / Job");
                setSelectedPreset(SAMPLE_PHOTO_PRESETS[7]);
                setShowNewForm(true);
              }}
              className="py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm"
            >
              {t.addNewServiceBtn}
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {myProducts.map((prod) => (
            <div
              key={prod.id}
              className="bg-white rounded-2xl p-3.5 border border-slate-200 space-y-2.5 shadow-2xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${prod.bgGradient} flex items-center justify-center text-2xl overflow-hidden shrink-0`}
                  >
                    {prod.mainPhotoUrl ? (
                      <img
                        src={prod.mainPhotoUrl}
                        alt={getLocalizedText(prod.name)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span>{prod.emoji}</span>
                    )}
                  </div>
                  <div>
                    <span
                      className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded ${
                        prod.category === "Services"
                          ? "bg-indigo-100 text-indigo-800"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {prod.category === "Services" ? "Service" : "Product"}
                    </span>
                    <h3 className="text-xs font-extrabold text-slate-900 mt-0.5">
                      {getLocalizedText(prod.name)}
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      {prod.unit} • {prod.variations.length} options
                    </p>
                  </div>
                </div>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    prod.approvalStatus === "Approved"
                      ? "bg-emerald-100 text-emerald-800"
                      : prod.approvalStatus === "Pending Approval"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-rose-100 text-rose-800"
                  }`}
                >
                  {prod.approvalStatus}
                </span>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-100">
                {prod.variations.map((v) => (
                  <div
                    key={v.id}
                    className="flex items-center justify-between text-xs bg-slate-50 px-2.5 py-1.5 rounded-xl"
                  >
                    <span className="font-semibold text-slate-700 truncate">
                      {v.label} • ₱{v.price} ({v.stock} stock)
                    </span>
                    <button
                      onClick={() => {
                        setProducts((prev) =>
                          prev.map((p) =>
                            p.id === prod.id
                              ? {
                                  ...p,
                                  variations: p.variations.map((vr) =>
                                    vr.id === v.id
                                      ? { ...vr, stock: vr.stock + 5 }
                                      : vr
                                  )
                                }
                              : p
                          )
                        );
                        triggerToast(`+5 stock added to ${v.label}`);
                      }}
                      className="px-2 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-extrabold shrink-0"
                    >
                      {t.updateStock}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {showNewForm && (
          <SupplierProductCreatorModal
            t={t}
            onClose={() => setShowNewForm(false)}
            onSubmit={handleCreateProduct}
            nameEn={nameEn}
            setNameEn={setNameEn}
            nameTl={nameTl}
            setNameTl={setNameTl}
            nameCeb={nameCeb}
            setNameCeb={setNameCeb}
            descEn={descEn}
            setDescEn={setDescEn}
            descTl={descTl}
            setDescTl={setDescTl}
            descCeb={descCeb}
            setDescCeb={setDescCeb}
            category={category}
            setCategory={setCategory}
            unit={unit}
            setUnit={setUnit}
            minOrderQty={minOrderQty}
            setMinOrderQty={setMinOrderQty}
            selectedPreset={selectedPreset}
            setSelectedPreset={setSelectedPreset}
            mainPhotoUrl={mainPhotoUrl}
            setMainPhotoUrl={setMainPhotoUrl}
            handleMainPhotoUpload={handleMainPhotoUpload}
            extraPhotoUrls={extraPhotoUrls}
            setExtraPhotoUrls={setExtraPhotoUrls}
            handleExtraPhotoUpload={handleExtraPhotoUpload}
            draftVariations={draftVariations}
            addDraftVariationRow={addDraftVariationRow}
            updateDraftVariation={updateDraftVariation}
            removeDraftVariation={removeDraftVariation}
          />
        )}
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-base font-extrabold text-slate-900">
        {t.assignedTasks} ({myAssignedOrders.length})
      </h2>

      {myAssignedOrders.length === 0 ? (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 text-center text-xs text-slate-500">
          No assigned preparation tasks yet.
        </div>
      ) : (
        myAssignedOrders.map((task) => (
          <div
            key={task.orderId}
            className="bg-white rounded-2xl p-4 border border-slate-200 space-y-3 text-xs"
          >
            <div className="flex items-center justify-between">
              <span className="font-black text-emerald-700">{task.orderId}</span>
              <span className="text-[11px] text-slate-400">{task.createdAt}</span>
            </div>

            {task.items.map((item, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2"
              >
                <div className="flex justify-between">
                  <div>
                    <p className="font-extrabold text-slate-900">
                      {item.qty}× {getLocalizedText(item.productName)}
                    </p>
                    <p className="text-slate-500">{item.variationLabel}</p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold text-[10px] h-fit">
                    {item.supplierStatus}
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      updateSupplierItemStatus(
                        task.orderId,
                        item.productId,
                        "Preparing"
                      )
                    }
                    className="flex-1 py-2 rounded-xl bg-amber-500 text-white font-extrabold text-[11px]"
                  >
                    {t.markPreparing}
                  </button>
                  <button
                    onClick={() =>
                      updateSupplierItemStatus(
                        task.orderId,
                        item.productId,
                        "Ready for Collection"
                      )
                    }
                    className="flex-1 py-2 rounded-xl bg-emerald-600 text-white font-extrabold text-[11px]"
                  >
                    {t.markReadyCollection}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
}

// ============================================================================
// SUPPLIER PRODUCT OR SERVICE CREATOR MODAL
// ============================================================================
function SupplierProductCreatorModal({
  t,
  onClose,
  onSubmit,
  nameEn,
  setNameEn,
  nameTl,
  setNameTl,
  nameCeb,
  setNameCeb,
  descEn,
  setDescEn,
  descTl,
  setDescTl,
  descCeb,
  setDescCeb,
  category,
  setCategory,
  unit,
  setUnit,
  minOrderQty,
  setMinOrderQty,
  selectedPreset,
  setSelectedPreset,
  mainPhotoUrl,
  setMainPhotoUrl,
  handleMainPhotoUpload,
  extraPhotoUrls,
  handleExtraPhotoUpload,
  draftVariations,
  addDraftVariationRow,
  updateDraftVariation,
  removeDraftVariation
}) {
  return (
    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex flex-col justify-end">
      <div className="bg-white rounded-t-3xl max-h-[92%] flex flex-col shadow-2xl">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between shrink-0">
          <h3 className="text-base font-extrabold text-slate-900">
            {t.newProductFormTitle}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-slate-100 text-slate-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="p-4 overflow-y-auto space-y-4 text-xs">
          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 space-y-2">
            <label className="font-extrabold text-slate-800 block">
              {t.listingTypeLabel}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setCategory("Consumables");
                  setUnit("Tray");
                }}
                className={`p-2.5 rounded-xl border text-left font-bold transition-all ${
                  category !== "Services"
                    ? "bg-emerald-600 text-white border-emerald-600"
                    : "bg-white text-slate-700 border-slate-200"
                }`}
              >
                {t.listingTypeProduct}
              </button>
              <button
                type="button"
                onClick={() => {
                  setCategory("Services");
                  setUnit("Service / Job");
                }}
                className={`p-2.5 rounded-xl border text-left font-bold transition-all ${
                  category === "Services"
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white text-slate-700 border-slate-200"
                }`}
              >
                {t.listingTypeService}
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-extrabold text-emerald-800">
              {t.basicInfoSection}
            </h4>
            <div>
              <label className="font-bold text-slate-700 block mb-1">
                {t.productNameEn}
              </label>
              <input
                type="text"
                required
                value={nameEn}
                onChange={(e) => setNameEn(e.target.value)}
                placeholder={
                  category === "Services"
                    ? "e.g. Tarpaulin Printing & Layout"
                    : "e.g. Fresh Farm Eggs"
                }
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-semibold"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  {t.productNameTl}
                </label>
                <input
                  type="text"
                  value={nameTl}
                  onChange={(e) => setNameTl(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  {t.productNameCeb}
                </label>
                <input
                  type="text"
                  value={nameCeb}
                  onChange={(e) => setNameCeb(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
                />
              </div>
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">
                {t.productDescEn}
              </label>
              <textarea
                rows="2"
                required
                value={descEn}
                onChange={(e) => setDescEn(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-extrabold text-emerald-800">{t.photosSection}</h4>
            <div className="flex items-center gap-3">
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${selectedPreset.bg} flex items-center justify-center text-3xl overflow-hidden border border-slate-200 shrink-0`}
              >
                {mainPhotoUrl ? (
                  <img
                    src={mainPhotoUrl}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span>{selectedPreset.emoji}</span>
                )}
              </div>
              <div className="space-y-1.5 flex-1">
                <label className="inline-block px-3 py-2 rounded-xl bg-slate-900 text-white font-bold cursor-pointer">
                  {t.uploadPhotoBtn}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleMainPhotoUpload}
                    className="hidden"
                  />
                </label>
                <p className="text-[11px] text-slate-500">{t.orPickSamplePhoto}</p>
              </div>
            </div>

            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {SAMPLE_PHOTO_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setMainPhotoUrl(null);
                    setSelectedPreset(preset);
                  }}
                  className={`px-2.5 py-1.5 rounded-xl border text-xs font-bold shrink-0 flex items-center gap-1 ${
                    !mainPhotoUrl && selectedPreset.label === preset.label
                      ? "bg-emerald-50 border-emerald-600 text-emerald-900"
                      : "bg-white border-slate-200 text-slate-600"
                  }`}
                >
                  <span>{preset.emoji}</span>
                  <span>{preset.label}</span>
                </button>
              ))}
            </div>

            <div className="pt-1">
              <label className="inline-block px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 font-bold cursor-pointer">
                {t.addExtraPhotoBtn} ({extraPhotoUrls.length})
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleExtraPhotoUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="font-bold text-slate-700 block mb-1">
                {t.productUnitLabel}
              </label>
              <input
                type="text"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-semibold"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">
                {t.minOrderQtyLabel}
              </label>
              <input
                type="number"
                min="1"
                value={minOrderQty}
                onChange={(e) => setMinOrderQty(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-semibold"
              />
            </div>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-extrabold text-emerald-800">
              {t.sizesAndPricesSection}
            </h4>
            <p className="text-[11px] text-slate-500">{t.sizesHelperText}</p>

            {draftVariations.map((row) => (
              <div
                key={row.id}
                className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2"
              >
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={row.label}
                    onChange={(e) =>
                      updateDraftVariation(row.id, "label", e.target.value)
                    }
                    placeholder={t.optionNamePlaceholder}
                    className="flex-1 px-3 py-2 rounded-xl bg-white border border-slate-200 font-semibold"
                  />
                  {draftVariations.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeDraftVariation(row.id)}
                      className="p-2 rounded-xl bg-rose-100 text-rose-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] font-bold text-slate-600">
                      {t.priceLabel}
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      value={row.price}
                      onChange={(e) =>
                        updateDraftVariation(row.id, "price", e.target.value)
                      }
                      placeholder="150"
                      className="w-full mt-0.5 px-2.5 py-2 rounded-xl bg-white border border-slate-200 font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-600">
                      {t.stockLabel}
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={row.stock}
                      onChange={(e) =>
                        updateDraftVariation(row.id, "stock", e.target.value)
                      }
                      className="w-full mt-0.5 px-2.5 py-2 rounded-xl bg-white border border-slate-200 font-bold"
                    />
                  </div>
                </div>

                {category !== "Services" && (
                  <label className="flex items-center gap-2 text-[11px] font-semibold text-slate-700 pt-1">
                    <input
                      type="checkbox"
                      checked={row.isVariableWeight}
                      onChange={(e) =>
                        updateDraftVariation(
                          row.id,
                          "isVariableWeight",
                          e.target.checked
                        )
                      }
                    />
                    <span>{t.isVariableWeight}</span>
                  </label>
                )}
              </div>
            ))}

            <button
              type="button"
              onClick={addDraftVariationRow}
              className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold"
            >
              {t.addAnotherOptionBtn}
            </button>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md shadow-emerald-600/20"
          >
            {t.submitForApproval}
          </button>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// BOOK A RIDE SCREEN (DEDICATED BAO-BAO / TRICYCLE TRANSPORT)
// ============================================================================
function BookRideScreen({
  t,
  selectedSubdivision,
  currentCustomer,
  bookings,
  setBookings,
  pushAdminNotification,
  triggerToast
}) {
  const [vehicleType, setVehicleType] = useState("Bao-Bao (Electric / Bajaj)");
  const [pickup, setPickup] = useState(
    `${selectedSubdivision}, ${currentCustomer?.address || "Phase 2, Blk 14 Lot 8"}`
  );
  const [destination, setDestination] = useState("");
  const [dateTime, setDateTime] = useState("Today – ASAP");
  const [passengers, setPassengers] = useState("1");
  const [cargo, setCargo] = useState("");

  const handleBookRide = (e) => {
    e.preventDefault();
    if (!pickup.trim() || !destination.trim()) return;
    const id = `EZB-${String(bookings.length + 1).padStart(6, "0")}`;
    const newBooking = {
      id,
      customerId: currentCustomer.id,
      customerName: currentCustomer.name,
      phone: currentCustomer.phone,
      vehicleType,
      pickup: pickup.trim(),
      destination: destination.trim(),
      dateTime,
      passengers: Number(passengers) || 1,
      cargo: cargo.trim(),
      status: "Pending"
    };
    setBookings((prev) => [newBooking, ...prev]);
    pushAdminNotification(
      "New Booking",
      id,
      `${currentCustomer.name} (${currentCustomer.id})`,
      `${vehicleType}: ${pickup} → ${destination}`,
      "services"
    );
    setDestination("");
    setCargo("");
    triggerToast(`${t.rideSuccessMsg} ${id}`);
  };

  return (
    <div className="p-4 space-y-4">
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5">
        <h2 className="text-base font-extrabold text-emerald-950">
          {t.ridePageTitle}
        </h2>
        <p className="text-xs text-emerald-800 mt-0.5">{t.ridePageSub}</p>
      </div>

      <form
        onSubmit={handleBookRide}
        className="bg-white rounded-2xl p-4 border border-slate-200 space-y-3"
      >
        <div>
          <label className="text-xs font-bold text-slate-700 block mb-1.5">
            {t.vehicleTypeLabel}
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: "Bao-Bao (Electric / Bajaj)", label: t.vehicleBaoBao },
              { id: "Tricycle", label: t.vehicleTricycle }
            ].map((veh) => (
              <button
                key={veh.id}
                type="button"
                onClick={() => setVehicleType(veh.id)}
                className={`p-2.5 rounded-xl border text-xs font-extrabold transition-all ${
                  vehicleType === veh.id
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                    : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                {veh.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-slate-700">
            {t.pickupLocation}
          </label>
          <input
            type="text"
            required
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            className="w-full mt-1 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-slate-700">
            {t.destination}
          </label>
          <input
            type="text"
            required
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="e.g. SM City Butuan / Langihan Market / Highway"
            className="w-full mt-1 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold"
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-xs font-bold text-slate-700">
              {t.dateAndTime}
            </label>
            <input
              type="text"
              value={dateTime}
              onChange={(e) => setDateTime(e.target.value)}
              className="w-full mt-1 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-700">
              {t.passengers}
            </label>
            <input
              type="number"
              min="1"
              max="8"
              value={passengers}
              onChange={(e) => setPassengers(e.target.value)}
              className="w-full mt-1 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold"
            />
          </div>
        </div>
        <div>
          <label className="text-xs font-bold text-slate-700">
            {t.cargoInfo}
          </label>
          <input
            type="text"
            value={cargo}
            onChange={(e) => setCargo(e.target.value)}
            placeholder="e.g. 1 box, stroller, groceries"
            className="w-full mt-1 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs"
          />
        </div>
        <button
          type="submit"
          className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-sm"
        >
          {t.submitRideBooking}
        </button>
      </form>
    </div>
  );
}

// ============================================================================
// COMMUNITY HELP, WATER BILL & ASK ADMIN
// ============================================================================
function CommunityHelpHub({
  t,
  currentCustomer,
  serviceRequests,
  setServiceRequests,
  inquiries,
  setInquiries,
  pushAdminNotification,
  triggerToast
}) {
  const [subTab, setSubTab] = useState("water");

  const [wbPhase, setWbPhase] = useState("2");
  const [wbBlock, setWbBlock] = useState("14");
  const [wbLot, setWbLot] = useState("8");
  const [billAmount, setBillAmount] = useState("");
  const [dueDate, setDueDate] = useState("2026-12-10");
  const convenienceFee = 25;
  const numericBill = parseFloat(billAmount) || 0;

  const [otherType, setOtherType] = useState("Water Refill Pickup & Delivery");
  const [otherNotes, setOtherNotes] = useState("");

  const [inqSubject, setInqSubject] = useState("");
  const [inqMessage, setInqMessage] = useState("");

  const handleWaterBillSubmit = (e) => {
    e.preventDefault();
    if (numericBill <= 0) return;
    const id = `EZSR-${String(serviceRequests.length + 1).padStart(6, "0")}`;
    const newReq = {
      id,
      customerId: currentCustomer.id,
      customerName: currentCustomer.name,
      phone: currentCustomer.phone,
      type: "Water Bill Payment Assistance",
      details: `Phase ${wbPhase}, Blk ${wbBlock} Lot ${wbLot} • Due: ${dueDate} • Bill: ₱${numericBill} + ₱${convenienceFee} Fee`,
      totalAmount: numericBill + convenienceFee,
      status: "Pending"
    };
    setServiceRequests((prev) => [newReq, ...prev]);
    pushAdminNotification(
      "New Service",
      id,
      `${currentCustomer.name} (${currentCustomer.id})`,
      `Water Bill Assist • Total ₱${numericBill + convenienceFee}`,
      "services"
    );
    setBillAmount("");
    triggerToast(`${id} submitted!`);
  };

  const handleOtherServiceSubmit = (e) => {
    e.preventDefault();
    if (!otherNotes.trim()) return;
    const id = `EZSR-${String(serviceRequests.length + 1).padStart(6, "0")}`;
    const newReq = {
      id,
      customerId: currentCustomer.id,
      customerName: currentCustomer.name,
      phone: currentCustomer.phone,
      type: otherType,
      details: otherNotes,
      totalAmount: 50,
      status: "Pending"
    };
    setServiceRequests((prev) => [newReq, ...prev]);
    pushAdminNotification(
      "New Service",
      id,
      `${currentCustomer.name} (${currentCustomer.id})`,
      `${otherType}: ${otherNotes}`,
      "services"
    );
    setOtherNotes("");
    triggerToast(`${id} submitted!`);
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (!inqMessage.trim()) return;
    const id = `EZI-${String(inquiries.length + 1).padStart(6, "0")}`;
    const newInq = {
      id,
      customerId: currentCustomer.id,
      customerName: currentCustomer.name,
      subject: inqSubject || "General Inquiry",
      message: inqMessage,
      status: "Open"
    };
    setInquiries((prev) => [newInq, ...prev]);
    pushAdminNotification(
      "New Inquiry",
      id,
      `${currentCustomer.name} (${currentCustomer.id})`,
      inqSubject || inqMessage,
      "services"
    );
    setInqSubject("");
    setInqMessage("");
    triggerToast(`${id} sent!`);
  };

  return (
    <div className="p-4 space-y-4">
      <div className="bg-sky-50 border border-sky-200 rounded-2xl p-3.5">
        <h2 className="text-base font-extrabold text-sky-950">
          {t.helpPageTitle}
        </h2>
        <p className="text-xs text-sky-800 mt-0.5">{t.helpPageSub}</p>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {[
          { id: "water", label: t.tabWaterBill, icon: <Droplets className="w-4 h-4" /> },
          { id: "other", label: t.tabOtherServices, icon: <Wrench className="w-4 h-4" /> },
          { id: "inquiry", label: t.tabInquiry, icon: <HelpCircle className="w-4 h-4" /> }
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setSubTab(item.id)}
            className={`p-2.5 rounded-xl border text-[11px] font-extrabold flex flex-col items-center justify-center gap-1 text-center transition-all ${
              subTab === item.id
                ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                : "bg-white text-slate-700 border-slate-200"
            }`}
          >
            {item.icon}
            <span className="leading-tight">{item.label}</span>
          </button>
        ))}
      </div>

      {subTab === "water" && (
        <form
          onSubmit={handleWaterBillSubmit}
          className="bg-white rounded-2xl p-4 border border-slate-200 space-y-3"
        >
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-[11px] font-bold text-slate-700">
                {t.phase}
              </label>
              <input
                type="text"
                value={wbPhase}
                onChange={(e) => setWbPhase(e.target.value)}
                className="w-full mt-1 px-2.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700">
                {t.block}
              </label>
              <input
                type="text"
                value={wbBlock}
                onChange={(e) => setWbBlock(e.target.value)}
                className="w-full mt-1 px-2.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700">
                {t.lot}
              </label>
              <input
                type="text"
                value={wbLot}
                onChange={(e) => setWbLot(e.target.value)}
                className="w-full mt-1 px-2.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs font-bold text-slate-700">
                {t.billAmount}
              </label>
              <input
                type="number"
                required
                value={billAmount}
                onChange={(e) => setBillAmount(e.target.value)}
                placeholder="550"
                className="w-full mt-1 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700">
                {t.dueDate}
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full mt-1 px-2.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold"
              />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-xs space-y-1">
            <div className="flex justify-between text-sky-900">
              <span>{t.convenienceFee}:</span>
              <span className="font-bold">₱{convenienceFee}</span>
            </div>
            <div className="flex justify-between font-black text-sky-950 text-sm pt-1 border-t border-sky-200">
              <span>{t.totalToCollect}:</span>
              <span>₱{numericBill > 0 ? numericBill + convenienceFee : 0}</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-emerald-600 text-white font-extrabold text-xs shadow-sm"
          >
            {t.submitWaterBill}
          </button>
        </form>
      )}

      {subTab === "other" && (
        <form
          onSubmit={handleOtherServiceSubmit}
          className="bg-white rounded-2xl p-4 border border-slate-200 space-y-3"
        >
          <div>
            <label className="text-xs font-bold text-slate-700">
              {t.serviceType}
            </label>
            <select
              value={otherType}
              onChange={(e) => setOtherType(e.target.value)}
              className="w-full mt-1 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold"
            >
              <option value="Water Refill Pickup & Delivery">{t.srvWaterRefill}</option>
              <option value="Printing & Graphic Services">{t.srvPrinting}</option>
              <option value="Subdivision Errand / Pickup">{t.srvErrand}</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-700">
              {t.serviceDetails}
            </label>
            <textarea
              rows="3"
              required
              value={otherNotes}
              onChange={(e) => setOtherNotes(e.target.value)}
              placeholder="Specify quantity, size, or pickup instructions..."
              className="w-full mt-1 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-emerald-600 text-white font-extrabold text-xs shadow-sm"
          >
            {t.submitServiceReq}
          </button>
        </form>
      )}

      {subTab === "inquiry" && (
        <form
          onSubmit={handleInquirySubmit}
          className="bg-white rounded-2xl p-4 border border-slate-200 space-y-3"
        >
          <div>
            <label className="text-xs font-bold text-slate-700">
              {t.inquirySubject}
            </label>
            <input
              type="text"
              value={inqSubject}
              onChange={(e) => setInqSubject(e.target.value)}
              placeholder="e.g. Bulk order schedule"
              className="w-full mt-1 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-700">
              {t.inquiryMessage}
            </label>
            <textarea
              rows="3"
              required
              value={inqMessage}
              onChange={(e) => setInqMessage(e.target.value)}
              className="w-full mt-1 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-emerald-600 text-white font-extrabold text-xs shadow-sm"
          >
            {t.submitInquiry}
          </button>
        </form>
      )}
    </div>
  );
}

// ============================================================================
// CUSTOMER ORDERS, BOOKINGS & SERVICE HISTORY
// ============================================================================
function CustomerOrdersAndHistory({
  t,
  getLocalizedText,
  orders,
  bookings,
  serviceRequests,
  inquiries
}) {
  const [filter, setFilter] = useState("orders");

  return (
    <div className="p-4 space-y-3.5">
      <h2 className="text-base font-extrabold text-slate-900">
        {t.myOrdersTitle}
      </h2>

      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {[
          { id: "orders", label: `${t.filterOrders} (${orders.length})` },
          { id: "rides", label: `${t.filterRides} (${bookings.length})` },
          { id: "services", label: `${t.filterServices} (${serviceRequests.length})` },
          { id: "inquiries", label: `${t.filterInquiries} (${inquiries.length})` }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap ${
              filter === tab.id
                ? "bg-emerald-600 text-white"
                : "bg-white text-slate-600 border border-slate-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filter === "orders" &&
        orders.map((order) => {
          const subtotal = order.items.reduce(
            (sum, i) => sum + i.unitPrice * i.qty,
            0
          );
          const total = subtotal + order.deliveryFee;
          const stepIndex = ORDER_PIPELINE.indexOf(order.status);

          return (
            <div
              key={order.id}
              className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs space-y-3"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-black text-emerald-700">
                    {order.id}
                  </span>
                  <p className="text-[11px] text-slate-400">{order.createdAt}</p>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-emerald-100 text-emerald-800">
                  {t[`st_${order.status}`] || order.status}
                </span>
              </div>

              <div>
                <div className="grid grid-cols-8 gap-1">
                  {ORDER_PIPELINE.map((st, idx) => (
                    <div
                      key={st}
                      className={`h-1.5 rounded-full ${
                        idx <= stepIndex ? "bg-emerald-500" : "bg-slate-200"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-[10px] font-bold text-slate-500 mt-1">
                  {t[`st_${order.status}`] || order.status} ({stepIndex + 1}/8)
                </p>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-100">
                {order.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between text-xs"
                  >
                    <div>
                      <span className="font-bold text-slate-800">
                        {item.qty}× {getLocalizedText(item.productName)}
                      </span>
                      <span className="text-[11px] text-slate-500 block">
                        {item.variationLabel}
                      </span>
                      {item.isVariableWeight && (
                        <span
                          className={`inline-block text-[9px] font-bold px-1.5 py-0.5 rounded mt-0.5 ${
                            item.weightConfirmed
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {item.weightConfirmed
                            ? t.weightConfirmedBadge
                            : t.weightEstimatedBadge}
                        </span>
                      )}
                    </div>
                    <span className="font-bold text-slate-900">
                      ₱{item.unitPrice * item.qty}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-semibold">
                  {order.paymentMethod}
                </span>
                <span className="text-sm font-black text-emerald-700">
                  ₱{total}
                </span>
              </div>
            </div>
          );
        })}

      {filter === "rides" &&
        bookings.map((b) => (
          <div
            key={b.id}
            className="bg-white rounded-2xl p-3.5 border border-slate-200 space-y-1.5 text-xs"
          >
            <div className="flex justify-between items-center">
              <span className="font-black text-emerald-700">
                {b.id} • {b.vehicleType || "Bao-Bao / Tricycle"}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold text-[10px]">
                {t[`st_${b.status}`] || b.status}
              </span>
            </div>
            <p className="font-bold text-slate-900">
              {b.pickup} → {b.destination}
            </p>
            <p className="text-slate-500">
              {b.dateTime} • {b.passengers} pax
            </p>
          </div>
        ))}

      {filter === "services" &&
        serviceRequests.map((sr) => (
          <div
            key={sr.id}
            className="bg-white rounded-2xl p-3.5 border border-slate-200 space-y-1.5 text-xs"
          >
            <div className="flex justify-between items-center">
              <span className="font-black text-emerald-700">{sr.id}</span>
              <span className="px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 font-bold text-[10px]">
                {t[`st_${sr.status}`] || sr.status}
              </span>
            </div>
            <p className="font-bold text-slate-900">{sr.type}</p>
            <p className="text-slate-600">{sr.details}</p>
          </div>
        ))}

      {filter === "inquiries" &&
        inquiries.map((inq) => (
          <div
            key={inq.id}
            className="bg-white rounded-2xl p-3.5 border border-slate-200 space-y-1.5 text-xs"
          >
            <div className="flex justify-between items-center">
              <span className="font-black text-emerald-700">{inq.id}</span>
              <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-bold text-[10px]">
                {inq.status}
              </span>
            </div>
            <p className="font-bold text-slate-900">{inq.subject}</p>
            <p className="text-slate-600">{inq.message}</p>
          </div>
        ))}
    </div>
  );
}

// ============================================================================
// SHOPPING BAG & MULTI-SUPPLIER COMBINED CHECKOUT DRAWER
// ============================================================================
function ShoppingBagDrawer({
  t,
  getLocalizedText,
  enrichedBag,
  bagBySupplier,
  bagItemsSubtotal,
  deliveryFee,
  bagGrandTotal,
  selectedCity,
  selectedSubdivision,
  currentCustomer,
  updateBagQty,
  checkoutOpen,
  setCheckoutOpen,
  onClose,
  onSubmitOrder
}) {
  const [customerName, setCustomerName] = useState(currentCustomer?.name || "");
  const [contactNumber, setContactNumber] = useState(currentCustomer?.phone || "");
  const [phase, setPhase] = useState("2");
  const [block, setBlock] = useState("14");
  const [lot, setLot] = useState("8");
  const [landmark, setLandmark] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash – Exact Amount");
  const [cashGiven, setCashGiven] = useState("");
  const [gcashRef, setGcashRef] = useState("");
  const [formError, setFormError] = useState("");

  const numericCashGiven = parseFloat(cashGiven) || 0;
  const calculatedChange = Math.max(0, numericCashGiven - bagGrandTotal);

  const handleConfirmOrder = (e) => {
    e.preventDefault();
    setFormError("");

    if (!customerName.trim() || !contactNumber.trim() || !phase.trim() || !block.trim() || !lot.trim()) {
      setFormError(t.validationRequired);
      return;
    }

    if (paymentMethod === "Cash – Need Change" && numericCashGiven < bagGrandTotal) {
      setFormError(t.insufficientCashError);
      return;
    }

    if (paymentMethod === "GCash" && gcashRef.trim().length < 6) {
      setFormError(t.validationGCash);
      return;
    }

    const newOrder = {
      id: `EZO-${String(Math.floor(100000 + Math.random() * 900000))}`,
      customerId: currentCustomer?.id || "EZC-000001",
      customerName: customerName.trim(),
      customerPhone: contactNumber.trim(),
      city: selectedCity,
      subdivision: selectedSubdivision,
      phase: phase.trim(),
      block: block.trim(),
      lot: lot.trim(),
      landmark: landmark.trim(),
      status: "New",
      createdAt: "Just now",
      paymentMethod,
      cashGiven: paymentMethod === "Cash – Need Change" ? numericCashGiven : bagGrandTotal,
      changeDue: paymentMethod === "Cash – Need Change" ? calculatedChange : 0,
      gcashRef: paymentMethod === "GCash" ? gcashRef.trim() : null,
      paymentVerified: false,
      deliveryFee,
      items: enrichedBag.map((item) => ({
        productId: item.product.id,
        productName: item.product.name,
        variationLabel: item.variation.label,
        supplierId: item.product.supplierId,
        supplierName: item.product.supplierName,
        qty: item.qty,
        unitPrice: item.variation.price,
        isVariableWeight: Boolean(item.product.isVariableWeight || item.variation.isVariableWeight),
        weightConfirmed: !(item.product.isVariableWeight || item.variation.isVariableWeight),
        supplierStatus: "Pending",
        adminCollected: false
      }))
    };

    onSubmitOrder(newOrder);
  };

  return (
    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex flex-col justify-end">
      <div className="bg-white rounded-t-3xl max-h-[92%] flex flex-col shadow-2xl">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            {checkoutOpen && (
              <button
                onClick={() => setCheckoutOpen(false)}
                className="p-1.5 rounded-full bg-slate-100 text-slate-700"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                {checkoutOpen ? t.checkoutTitle : t.shoppingBag}
              </h3>
              <p className="text-[11px] text-emerald-700 font-bold">
                {selectedSubdivision}, {selectedCity}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-100 text-slate-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto space-y-4">
          {enrichedBag.length === 0 ? (
            <div className="text-center py-10 space-y-2">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <h4 className="text-sm font-extrabold text-slate-800">
                {t.emptyBagTitle}
              </h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                {t.emptyBagSub}
              </p>
              <button
                onClick={onClose}
                className="mt-3 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold"
              >
                {t.browseMarket}
              </button>
            </div>
          ) : !checkoutOpen ? (
            <>
              <p className="text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-xl">
                {t.groupedBySupplier}
              </p>
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-[11px] font-extrabold text-amber-900">
                <Truck className="w-4 h-4 text-amber-700 shrink-0" />
                <span>{t.adminTransportBadge}</span>
              </div>

              {bagBySupplier.map((group) => (
                <div
                  key={group.supplierId}
                  className="bg-slate-50 rounded-2xl p-3 border border-slate-200/80 space-y-2.5"
                >
                  <div className="flex items-center justify-between text-xs border-b border-slate-200/70 pb-1.5">
                    <span className="font-extrabold text-slate-800">
                      {group.supplierName}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">
                      {group.supplierId}
                    </span>
                  </div>

                  {group.items.map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-2 bg-white p-2.5 rounded-xl border border-slate-100"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-extrabold text-slate-900 truncate">
                          {getLocalizedText(item.product.name)}
                        </p>
                        <p className="text-[11px] text-slate-500 truncate">
                          {item.variation.label}
                        </p>
                        <p className="text-xs font-black text-emerald-700 mt-0.5">
                          ₱{item.subtotal}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 bg-slate-100 rounded-lg p-1 shrink-0">
                        <button
                          onClick={() => updateBagQty(item.key, -1)}
                          className="w-7 h-7 rounded bg-white text-slate-800 flex items-center justify-center shadow-2xs"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center text-xs font-extrabold">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => updateBagQty(item.key, 1)}
                          className="w-7 h-7 rounded bg-white text-slate-800 flex items-center justify-center shadow-2xs"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ))}

              <div className="bg-white rounded-2xl p-3.5 border border-slate-200 space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>{t.itemsSubtotal}</span>
                  <span className="font-bold">₱{bagItemsSubtotal}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>{t.deliveryFee}</span>
                  <span className="font-bold">₱{deliveryFee}</span>
                </div>
                <div className="flex justify-between text-sm font-black text-slate-900 pt-2 border-t border-slate-100">
                  <span>{t.totalAmount}</span>
                  <span className="text-emerald-700">₱{bagGrandTotal}</span>
                </div>
              </div>

              <button
                onClick={() => setCheckoutOpen(true)}
                className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md shadow-emerald-600/20"
              >
                {t.proceedCheckout} • ₱{bagGrandTotal}
              </button>
            </>
          ) : (
            <form onSubmit={handleConfirmOrder} className="space-y-3.5 text-xs">
              {formError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-bold">
                  {formError}
                </div>
              )}

              <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200 space-y-2.5">
                <h4 className="font-extrabold text-slate-800">
                  {t.deliveryDetails}
                </h4>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    {t.customerName}
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 font-semibold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    {t.contactNumber}
                  </label>
                  <input
                    type="text"
                    required
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 font-semibold"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">
                      {t.phase}
                    </label>
                    <input
                      type="text"
                      required
                      value={phase}
                      onChange={(e) => setPhase(e.target.value)}
                      className="w-full px-2.5 py-2 rounded-xl bg-white border border-slate-200 font-bold"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">
                      {t.block}
                    </label>
                    <input
                      type="text"
                      required
                      value={block}
                      onChange={(e) => setBlock(e.target.value)}
                      className="w-full px-2.5 py-2 rounded-xl bg-white border border-slate-200 font-bold"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">
                      {t.lot}
                    </label>
                    <input
                      type="text"
                      required
                      value={lot}
                      onChange={(e) => setLot(e.target.value)}
                      className="w-full px-2.5 py-2 rounded-xl bg-white border border-slate-200 font-bold"
                    />
                  </div>
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    {t.landmark}
                  </label>
                  <input
                    type="text"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200"
                  />
                </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200 space-y-2.5">
                <h4 className="font-extrabold text-slate-800">
                  {t.paymentMethod}
                </h4>

                {[
                  { id: "Cash – Exact Amount", label: t.payCashExact },
                  { id: "Cash – Need Change", label: t.payCashChange },
                  { id: "GCash", label: t.payGCash }
                ].map((pm) => (
                  <label
                    key={pm.id}
                    className={`flex items-center gap-2.5 p-2.5 rounded-xl border cursor-pointer ${
                      paymentMethod === pm.id
                        ? "bg-emerald-50 border-emerald-600 font-extrabold text-emerald-950"
                        : "bg-white border-slate-200 font-semibold text-slate-700"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === pm.id}
                      onChange={() => setPaymentMethod(pm.id)}
                    />
                    <span>{pm.label}</span>
                  </label>
                ))}

                {paymentMethod === "Cash – Exact Amount" && (
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700">
                    <p>{t.exactAmountInstruction}</p>
                    <p className="text-base font-black text-emerald-700 mt-1">
                      ₱{bagGrandTotal}
                    </p>
                  </div>
                )}

                {paymentMethod === "Cash – Need Change" && (
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 space-y-2">
                    <label className="font-bold text-slate-700 block">
                      {t.cashGivenLabel}
                    </label>
                    <input
                      type="number"
                      required
                      value={cashGiven}
                      onChange={(e) => setCashGiven(e.target.value)}
                      placeholder="1000"
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-bold"
                    />
                    <div className="flex justify-between font-bold text-amber-800 bg-amber-50 px-2.5 py-1.5 rounded-lg">
                      <span>{t.calculatedChange}</span>
                      <span>₱{calculatedChange}</span>
                    </div>
                  </div>
                )}

                {paymentMethod === "GCash" && (
                  <div className="p-2.5 rounded-xl bg-sky-50 border border-sky-200 space-y-2 text-sky-950">
                    <p className="leading-relaxed">{t.gcashInstruction}</p>
                    <div>
                      <label className="font-bold block mb-1">
                        {t.gcashRefLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={gcashRef}
                        onChange={(e) => setGcashRef(e.target.value)}
                        placeholder={t.gcashRefPlaceholder}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-sky-300 font-mono font-bold"
                      />
                    </div>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md shadow-emerald-600/20"
              >
                {t.placeCombinedOrder} • ₱{bagGrandTotal}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 6. ADMIN CONTROL CENTER (EZA-000001)
// ============================================================================
function AdminExperience({
  t,
  getLocalizedText,
  adminTab,
  products,
  setProducts,
  orders,
  setOrders,
  bookings,
  setBookings,
  serviceRequests,
  setServiceRequests,
  inquiries,
  setInquiries,
  users,
  setUsers,
  alertTemplates,
  setAlertTemplates,
  notifications,
  triggerToast
}) {
  const [userSearch, setUserSearch] = useState("");
  const [weightInputs, setWeightInputs] = useState({});
  const [productToRemove, setProductToRemove] = useState(null);

  const unreadOrderAlerts = (notifications || []).filter(
    (n) => !n.read && n.event === "New Order"
  );

  if (adminTab === "orders") {
    return (
      <div className="p-4 space-y-4">
        {unreadOrderAlerts.length > 0 && (
          <div className="p-3.5 rounded-2xl bg-rose-600 text-white shadow-lg space-y-1.5">
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 animate-bounce shrink-0" />
              <span className="text-xs font-black uppercase tracking-wide">
                {t.urgentNewOrderBanner} ({unreadOrderAlerts.length})
              </span>
            </div>
            {unreadOrderAlerts.slice(0, 2).map((al) => (
              <p key={al.id} className="text-[11px] text-rose-100 font-semibold">
                • <strong>{al.refId}</strong> — {al.actorName} ({al.detail})
              </p>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between">
          <h2 className="text-base font-extrabold text-slate-900">
            {t.adminCenter} • {t.navAdmOrders} ({orders.length})
          </h2>
          <span className="text-[10px] font-extrabold px-2 py-1 rounded-lg bg-amber-100 text-amber-900">
            {t.adminTransportBadge}
          </span>
        </div>

        {orders.map((order) => {
          const currentIdx = ORDER_PIPELINE.indexOf(order.status);
          const nextStatus =
            currentIdx < ORDER_PIPELINE.length - 1
              ? ORDER_PIPELINE[currentIdx + 1]
              : null;

          const supplierGroups = {};
          order.items.forEach((it) => {
            if (!supplierGroups[it.supplierId]) {
              supplierGroups[it.supplierId] = {
                supplierName: it.supplierName,
                items: []
              };
            }
            supplierGroups[it.supplierId].items.push(it);
          });

          const total =
            order.items.reduce((s, i) => s + i.unitPrice * i.qty, 0) +
            order.deliveryFee;

          return (
            <div
              key={order.id}
              className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs space-y-3"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-black text-emerald-700">
                    {order.id}
                  </span>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    {order.customerName} ({order.customerId})
                  </h3>
                  <p className="text-[11px] text-slate-600 font-semibold mt-0.5">
                    {t.deliveryAddressLabel}: {order.subdivision}, Ph {order.phase} Blk {order.block} Lot {order.lot}
                  </p>
                  {order.landmark && (
                    <p className="text-[11px] text-slate-500">
                      Note: {order.landmark}
                    </p>
                  )}
                  <p className="text-[11px] text-slate-500">
                    {order.customerPhone}
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-emerald-100 text-emerald-800">
                  {t[`st_${order.status}`] || order.status}
                </span>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100">
                <span className="text-[11px] font-extrabold text-emerald-800 uppercase tracking-wider block">
                  {t.adminCollectionChecklist}
                </span>
                {Object.entries(supplierGroups).map(([sid, grp]) => (
                  <div
                    key={sid}
                    className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2"
                  >
                    <div className="text-[11px] font-extrabold text-slate-700 flex justify-between">
                      <span>{grp.supplierName}</span>
                      <span className="text-slate-400">{sid}</span>
                    </div>
                    {grp.items.map((item, idx) => {
                      const weightKey = `${order.id}_${item.productId}`;
                      return (
                        <div key={idx} className="text-xs space-y-1.5 bg-white p-2 rounded-lg border border-slate-100">
                          <div className="flex justify-between">
                            <span className="font-bold text-slate-800">
                              {item.qty}× {getLocalizedText(item.productName)} (
                              {item.variationLabel})
                            </span>
                            <span className="font-black text-emerald-700">
                              ₱{item.unitPrice * item.qty}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-[10px] text-slate-500">
                            <span>Supplier: {item.supplierStatus}</span>
                            {item.isVariableWeight && (
                              <span
                                className={`font-bold ${
                                  item.weightConfirmed
                                    ? "text-emerald-700"
                                    : "text-amber-700"
                                }`}
                              >
                                {item.weightConfirmed
                                  ? t.weightConfirmedBadge
                                  : t.weightEstimatedBadge}
                              </span>
                            )}
                          </div>

                          <div className="pt-1">
                            <button
                              type="button"
                              onClick={() => {
                                setOrders((prev) =>
                                  prev.map((o) =>
                                    o.id === order.id
                                      ? {
                                          ...o,
                                          items: o.items.map((it) =>
                                            it.productId === item.productId &&
                                            it.variationLabel === item.variationLabel
                                              ? {
                                                  ...it,
                                                  adminCollected: !it.adminCollected
                                                }
                                              : it
                                          )
                                        }
                                      : o
                                  )
                                );
                              }}
                              className={`w-full py-1.5 px-2.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1.5 border transition-colors ${
                                item.adminCollected
                                  ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                              }`}
                            >
                              <CheckCircle2
                                className={`w-3.5 h-3.5 ${
                                  item.adminCollected
                                    ? "text-emerald-600"
                                    : "text-slate-400"
                                }`}
                              />
                              <span>
                                {item.adminCollected
                                  ? t.itemCollectedCheck
                                  : t.markItemCollected}
                              </span>
                            </button>
                          </div>

                          {item.isVariableWeight && !item.weightConfirmed && (
                            <div className="flex items-center gap-1.5 pt-1">
                              <input
                                type="number"
                                placeholder={String(item.unitPrice)}
                                value={weightInputs[weightKey] || ""}
                                onChange={(e) =>
                                  setWeightInputs((prev) => ({
                                    ...prev,
                                    [weightKey]: e.target.value
                                  }))
                                }
                                className="w-24 px-2 py-1 rounded-lg bg-white border border-amber-300 text-xs font-bold"
                              />
                              <button
                                onClick={() => {
                                  const confirmedPrice =
                                    parseFloat(weightInputs[weightKey]) ||
                                    item.unitPrice;
                                  setOrders((prev) =>
                                    prev.map((o) =>
                                      o.id === order.id
                                        ? {
                                            ...o,
                                            items: o.items.map((it) =>
                                              it.productId === item.productId
                                                ? {
                                                    ...it,
                                                    unitPrice: confirmedPrice,
                                                    weightConfirmed: true
                                                  }
                                                : it
                                            )
                                          }
                                        : o
                                    )
                                  );
                                  triggerToast(`${t.weightConfirmedBadge}: ₱${confirmedPrice}`);
                                }}
                                className="px-2.5 py-1 rounded-lg bg-amber-500 text-white text-[10px] font-extrabold"
                              >
                                {t.confirmFinalWeight}
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>

              <div className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-slate-800 block">
                    {order.paymentMethod} • Total: ₱{total}
                  </span>
                  {order.paymentMethod === "Cash – Need Change" && (
                    <span className="text-[11px] text-amber-800 font-semibold">
                      Cash: ₱{order.cashGiven} • Change: ₱{order.changeDue}
                    </span>
                  )}
                  {order.paymentMethod === "GCash" && (
                    <span className="text-[11px] font-mono text-sky-800 block">
                      Ref: {order.gcashRef}
                    </span>
                  )}
                </div>

                {order.paymentVerified ? (
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[10px] font-extrabold">
                    {order.paymentMethod === "GCash"
                      ? t.gcashVerified
                      : t.codCollected}
                  </span>
                ) : (
                  <button
                    onClick={() => {
                      setOrders((prev) =>
                        prev.map((o) =>
                          o.id === order.id
                            ? {
                                ...o,
                                paymentVerified: true,
                                status: "PaymentCollected"
                              }
                            : o
                        )
                      );
                      triggerToast(`${order.id}: Payment Recorded!`);
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-900 text-white text-[10px] font-extrabold"
                  >
                    {order.paymentMethod === "GCash"
                      ? t.verifyGCashBtn
                      : t.recordCODBtn}
                  </button>
                )}
              </div>

              <div className="space-y-2">
                {order.status !== "Completed" && (
                  <button
                    onClick={() => {
                      setOrders((prev) =>
                        prev.map((o) =>
                          o.id === order.id
                            ? {
                                ...o,
                                status: "Completed",
                                paymentVerified: true
                              }
                            : o
                        )
                      );
                      triggerToast(
                        `${order.id}: ${t.st_Delivered} & ${t.st_PaymentCollected}!`
                      );
                    }}
                    className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-black flex items-center justify-center gap-1.5 shadow-2xs"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{t.markDeliveredAndPaidBtn}</span>
                  </button>
                )}

                {nextStatus && (
                  <button
                    onClick={() => {
                      setOrders((prev) =>
                        prev.map((o) =>
                          o.id === order.id ? { ...o, status: nextStatus } : o
                        )
                      );
                      triggerToast(
                        `${order.id} → ${t[`st_${nextStatus}`] || nextStatus}`
                      );
                    }}
                    className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center justify-center gap-1.5"
                  >
                    <span>
                      {t.advanceStatus}: {t[`st_${nextStatus}`] || nextStatus}
                    </span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  if (adminTab === "approvals") {
    return (
      <div className="p-4 space-y-4">
        <h2 className="text-base font-extrabold text-slate-900">
          {t.pendingApprovals}
        </h2>

        {products.map((prod) => (
          <div
            key={prod.id}
            className="bg-white rounded-2xl p-4 border border-slate-200 space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">{prod.emoji}</span>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded ${
                        prod.category === "Services"
                          ? "bg-indigo-100 text-indigo-800"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {prod.category === "Services" ? "Service" : "Product"}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">
                      {prod.supplierName} • {prod.subdivision}
                    </span>
                  </div>
                  <h3 className="text-xs font-extrabold text-slate-900 mt-0.5">
                    {getLocalizedText(prod.name)}
                  </h3>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    prod.approvalStatus === "Approved"
                      ? "bg-emerald-100 text-emerald-800"
                      : prod.approvalStatus === "Pending Approval"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-rose-100 text-rose-800"
                  }`}
                >
                  {prod.approvalStatus}
                </span>
                <button
                  onClick={() => setProductToRemove(prod)}
                  className="text-[10px] font-extrabold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 px-2 py-0.5 rounded-md transition-colors"
                >
                  {t.removeListingBtn}
                </button>
              </div>
            </div>

            {prod.approvalStatus === "Pending Approval" && (
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setProducts((prev) =>
                      prev.map((p) =>
                        p.id === prod.id ? { ...p, approvalStatus: "Approved" } : p
                      )
                    );
                    triggerToast(`${prod.name.en} Approved!`);
                  }}
                  className="flex-1 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold"
                >
                  {t.approveProduct}
                </button>
                <button
                  onClick={() => {
                    setProducts((prev) =>
                      prev.map((p) =>
                        p.id === prod.id ? { ...p, approvalStatus: "Rejected" } : p
                      )
                    );
                    triggerToast(`${prod.name.en} Rejected`);
                  }}
                  className="px-4 py-2 rounded-xl bg-rose-100 text-rose-700 text-xs font-extrabold"
                >
                  {t.rejectProduct}
                </button>
              </div>
            )}

            <div className="space-y-1.5 pt-2 border-t border-slate-100">
              {prod.variations.map((v) => (
                <div
                  key={v.id}
                  className="flex items-center justify-between gap-2 text-xs bg-slate-50 p-2 rounded-xl"
                >
                  <span className="font-semibold text-slate-800 truncate">
                    {v.label} (₱{v.price})
                  </span>
                  <select
                    value={v.status}
                    onChange={(e) => {
                      const newSt = e.target.value;
                      setProducts((prev) =>
                        prev.map((p) =>
                          p.id === prod.id
                            ? {
                                ...p,
                                variations: p.variations.map((vr) =>
                                  vr.id === v.id ? { ...vr, status: newSt } : vr
                                )
                              }
                            : p
                        )
                      );
                      triggerToast(`${v.label}: ${newSt}`);
                    }}
                    className="text-[11px] font-bold bg-white border border-slate-200 rounded-lg px-2 py-1 text-slate-800"
                  >
                    <option value="Available">{t.statusAvailable}</option>
                    <option value="Coming Soon">{t.statusComingSoon}</option>
                    <option value="Out of Stock">{t.statusOutOfStock}</option>
                    <option value="Not Available">{t.statusNotAvailable}</option>
                  </select>
                </div>
              ))}
            </div>
          </div>
        ))}

        {productToRemove && (
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-5 w-full max-w-sm shadow-2xl border border-slate-100">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mb-3">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h3 className="text-base font-extrabold text-slate-900">
                {t.confirmRemoveTitle}
              </h3>
              <p className="text-xs font-bold text-emerald-800 mt-1">
                {getLocalizedText(productToRemove.name)} ({productToRemove.id})
              </p>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                {t.confirmRemoveMsg}
              </p>
              <div className="mt-4 flex gap-2.5">
                <button
                  onClick={() => setProductToRemove(null)}
                  className="flex-1 py-2.5 rounded-xl font-bold text-xs bg-slate-100 text-slate-700 hover:bg-slate-200"
                >
                  {t.cancel}
                </button>
                <button
                  onClick={() => {
                    setProducts((prev) =>
                      prev.filter((item) => item.id !== productToRemove.id)
                    );
                    setProductToRemove(null);
                    triggerToast(t.listingRemovedToast);
                  }}
                  className="flex-1 py-2.5 rounded-xl font-bold text-xs bg-rose-600 text-white hover:bg-rose-700 shadow-sm"
                >
                  {t.confirmRemoveYes}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (adminTab === "services") {
    return (
      <div className="p-4 space-y-4">
        <h2 className="text-base font-extrabold text-slate-900">
          {t.servicesHubTitle}
        </h2>

        {bookings.map((b) => (
          <div
            key={b.id}
            className="bg-white rounded-2xl p-3.5 border border-slate-200 space-y-2 text-xs"
          >
            <div className="flex justify-between">
              <span className="font-black text-emerald-700">
                {b.id} • {b.vehicleType || "Bao-Bao / Tricycle"}
              </span>
              <span className="font-bold text-amber-700">{b.status}</span>
            </div>
            <p className="font-bold">
              {b.customerName} ({b.phone})
            </p>
            <p className="text-slate-600">
              {b.pickup} → {b.destination} ({b.dateTime})
            </p>
            {b.status === "Pending" && (
              <button
                onClick={() => {
                  setBookings((prev) =>
                    prev.map((item) =>
                      item.id === b.id ? { ...item, status: "Confirmed" } : item
                    )
                  );
                  triggerToast(`${b.id} Confirmed!`);
                }}
                className="w-full py-2 rounded-xl bg-emerald-600 text-white font-bold"
              >
                {t.confirmBookingBtn}
              </button>
            )}
          </div>
        ))}

        {serviceRequests.map((sr) => (
          <div
            key={sr.id}
            className="bg-white rounded-2xl p-3.5 border border-slate-200 space-y-2 text-xs"
          >
            <div className="flex justify-between">
              <span className="font-black text-emerald-700">{sr.id}</span>
              <span className="font-bold text-sky-700">{sr.status}</span>
            </div>
            <p className="font-bold">
              {sr.type} • {sr.customerName}
            </p>
            <p className="text-slate-600">{sr.details}</p>
            {sr.status === "Pending" && (
              <button
                onClick={() => {
                  setServiceRequests((prev) =>
                    prev.map((item) =>
                      item.id === sr.id ? { ...item, status: "Completed" } : item
                    )
                  );
                  triggerToast(`${sr.id} Completed!`);
                }}
                className="w-full py-2 rounded-xl bg-emerald-600 text-white font-bold"
              >
                {t.completeServiceBtn}
              </button>
            )}
          </div>
        ))}

        {inquiries.map((inq) => (
          <div
            key={inq.id}
            className="bg-white rounded-2xl p-3.5 border border-slate-200 space-y-2 text-xs"
          >
            <div className="flex justify-between">
              <span className="font-black text-emerald-700">{inq.id}</span>
              <span className="font-bold text-slate-600">{inq.status}</span>
            </div>
            <p className="font-bold">{inq.subject}</p>
            <p className="text-slate-600">{inq.message}</p>
            {inq.status === "Open" && (
              <button
                onClick={() => {
                  setInquiries((prev) =>
                    prev.map((item) =>
                      item.id === inq.id ? { ...item, status: "Resolved" } : item
                    )
                  );
                  triggerToast(`${inq.id} Resolved!`);
                }}
                className="w-full py-2 rounded-xl bg-slate-800 text-white font-bold"
              >
                {t.replyInquiryBtn}
              </button>
            )}
          </div>
        ))}
      </div>
    );
  }

  if (adminTab === "users") {
    const filteredUsers = users.filter((u) => {
      if (!userSearch.trim()) return true;
      const q = userSearch.toLowerCase();
      return (
        u.id.toLowerCase().includes(q) ||
        u.name.toLowerCase().includes(q) ||
        u.phone.toLowerCase().includes(q)
      );
    });

    return (
      <div className="p-4 space-y-3.5">
        <h2 className="text-base font-extrabold text-slate-900">
          {t.navAdmUsers} ({users.length})
        </h2>

        <input
          type="text"
          value={userSearch}
          onChange={(e) => setUserSearch(e.target.value)}
          placeholder={t.searchUsersPlaceholder}
          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-medium"
        />

        {filteredUsers.map((u) => (
          <div
            key={u.id}
            className="bg-white rounded-2xl p-3.5 border border-slate-200 flex items-center justify-between gap-2 text-xs"
          >
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-emerald-700">{u.id}</span>
                <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-bold">
                  {u.role}
                </span>
              </div>
              <p className="font-extrabold text-slate-900 mt-0.5">{u.name}</p>
              <p className="text-slate-500">
                {u.phone} • {u.subdivision}
              </p>
            </div>

            {u.role !== "Admin" && (
              <button
                onClick={() => {
                  const nextStatus =
                    u.status === "Active" ? "Suspended" : "Active";
                  setUsers((prev) =>
                    prev.map((item) =>
                      item.id === u.id ? { ...item, status: nextStatus } : item
                    )
                  );
                  triggerToast(`${u.id}: ${nextStatus}`);
                }}
                className={`px-3 py-1.5 rounded-xl font-bold text-[11px] ${
                  u.status === "Active"
                    ? "bg-rose-50 text-rose-700 border border-rose-200"
                    : "bg-emerald-600 text-white"
                }`}
              >
                {u.status === "Active" ? t.suspendAccount : t.activateAccount}
              </button>
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-base font-extrabold text-slate-900">
        {t.alertTemplatesTitle}
      </h2>

      {alertTemplates.map((tpl) => (
        <div
          key={tpl.id}
          className="bg-white rounded-2xl p-4 border border-slate-200 space-y-2.5 text-xs"
        >
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg">
              {tpl.event}
            </span>
            <label className="flex items-center gap-1.5 font-bold text-slate-700">
              <input
                type="checkbox"
                checked={tpl.enabled}
                onChange={(e) => {
                  const enabled = e.target.checked;
                  setAlertTemplates((prev) =>
                    prev.map((item) =>
                      item.id === tpl.id ? { ...item, enabled } : item
                    )
                  );
                }}
              />
              <span>{tpl.enabled ? t.activeStatus : "Off"}</span>
            </label>
          </div>

          <div className="space-y-1.5">
            <div>
              <span className="text-[10px] font-bold text-slate-400">
                English Title
              </span>
              <input
                type="text"
                value={tpl.title.en}
                onChange={(e) => {
                  const val = e.target.value;
                  setAlertTemplates((prev) =>
                    prev.map((item) =>
                      item.id === tpl.id
                        ? { ...item, title: { ...item.title, en: val } }
                        : item
                    )
                  );
                }}
                className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 font-semibold"
              />
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-400">
                Tagalog Title
              </span>
              <input
                type="text"
                value={tpl.title.tl}
                onChange={(e) => {
                  const val = e.target.value;
                  setAlertTemplates((prev) =>
                    prev.map((item) =>
                      item.id === tpl.id
                        ? { ...item, title: { ...item.title, tl: val } }
                        : item
                    )
                  );
                }}
                className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 font-semibold"
              />
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-400">
                Bisaya Title
              </span>
              <input
                type="text"
                value={tpl.title.ceb}
                onChange={(e) => {
                  const val = e.target.value;
                  setAlertTemplates((prev) =>
                    prev.map((item) =>
                      item.id === tpl.id
                        ? { ...item, title: { ...item.title, ceb: val } }
                        : item
                    )
                  );
                }}
                className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 font-semibold"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ============================================================================
// 7. FIRST-TIME LOGIN & SUBSCRIPTION REGISTRATION SCREEN
// ============================================================================
function LoginOrRegisterScreen({
  t,
  users,
  selectedCity,
  selectedSubdivision,
  onLoginSuccess,
  onRegisterSuccess
}) {
  const [mode, setMode] = useState("login");
  const [identifier, setIdentifier] = useState("");
  const [loginPin, setLoginPin] = useState("");
  const [loginError, setLoginError] = useState("");

  const [role, setRole] = useState("Customer");
  const [name, setName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [contactType, setContactType] = useState("Phone");
  const [contactValue, setContactValue] = useState("");
  const [newPin, setNewPin] = useState("");
  const [phase, setPhase] = useState("2");
  const [block, setBlock] = useState("10");
  const [lot, setLot] = useState("5");

  const handleSignIn = (e) => {
    e.preventDefault();
    setLoginError("");
    const q = identifier.trim().toLowerCase();
    const p = loginPin.trim();
    if (!q || !p) return;

    const matched = users.find(
      (u) =>
        (u.id.toLowerCase() === q || u.phone.toLowerCase() === q) &&
        (u.pin || "1234") === p
    );

    if (!matched) {
      setLoginError(t.invalidLoginError);
      return;
    }
    onLoginSuccess(matched);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (!name.trim() || !contactValue.trim() || newPin.trim().length < 4) return;

    const count = users.filter((u) => u.role === role).length + 1;
    const prefix = role === "Customer" ? "EZC" : "EZS";
    const uniqueId = `${prefix}-${String(count).padStart(6, "0")}`;

    const newUser = {
      id: uniqueId,
      role,
      name: name.trim(),
      contactPerson:
        role === "Supplier" ? contactPerson.trim() || name.trim() : undefined,
      contactType,
      phone: contactValue.trim(),
      pin: newPin.trim(),
      city: selectedCity,
      subdivision: selectedSubdivision,
      address: `Phase ${phase.trim()}, Block ${block.trim()}, Lot ${lot.trim()}`,
      status: "Active"
    };

    onRegisterSuccess(newUser);
  };

  return (
    <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-slate-50/70">
      <div className="text-center pt-2 space-y-2">
        <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-emerald-600/25 mx-auto">
          eZ
        </div>
        <h1 className="text-xl font-black text-slate-900">
          {t.loginScreenTitle}
        </h1>
        <p className="text-xs text-slate-600 leading-relaxed max-w-xs mx-auto">
          {t.loginScreenSub}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 bg-slate-200/80 p-1 rounded-2xl">
        <button
          type="button"
          onClick={() => {
            setMode("login");
            setLoginError("");
          }}
          className={`py-2.5 rounded-xl text-xs font-extrabold transition-all ${
            mode === "login"
              ? "bg-white text-emerald-800 shadow-xs"
              : "text-slate-600"
          }`}
        >
          {t.tabSignIn}
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("register");
            setLoginError("");
          }}
          className={`py-2.5 rounded-xl text-xs font-extrabold transition-all ${
            mode === "register"
              ? "bg-white text-emerald-800 shadow-xs"
              : "text-slate-600"
          }`}
        >
          {t.tabRegister}
        </button>
      </div>

      <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-900 font-semibold flex items-center gap-2">
        <Lock className="w-4 h-4 text-emerald-700 shrink-0" />
        <span>{t.privacyBanner}</span>
      </div>

      {mode === "login" ? (
        <form
          onSubmit={handleSignIn}
          className="bg-white rounded-3xl p-4 border border-slate-200 shadow-2xs space-y-3 text-xs"
        >
          {loginError && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-bold">
              {loginError}
            </div>
          )}

          <div>
            <label className="font-extrabold text-slate-700 block mb-1.5">
              {t.loginIdentifierLabel}
            </label>
            <input
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder={t.loginIdentifierPlaceholder}
              className="w-full px-3.5 py-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900"
            />
          </div>

          <div>
            <label className="font-extrabold text-slate-700 block mb-1.5">
              {t.pinLabel}
            </label>
            <input
              type="password"
              required
              value={loginPin}
              onChange={(e) => setLoginPin(e.target.value)}
              placeholder={t.pinPlaceholder}
              className="w-full px-3.5 py-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md shadow-emerald-600/20"
          >
            {t.signInBtn}
          </button>
        </form>
      ) : (
        <form
          onSubmit={handleRegister}
          className="bg-white rounded-3xl p-4 border border-slate-200 shadow-2xs space-y-3 text-xs"
        >
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: "Customer", label: t.registerBuyerTab },
              { id: "Supplier", label: t.registerSupplierTab }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setRole(tab.id)}
                className={`py-2.5 px-3 rounded-xl border text-xs font-extrabold transition-all ${
                  role === tab.id
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                    : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">
              {role === "Supplier" ? t.businessNameLabel : t.fullNameLabel}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={
                role === "Supplier"
                  ? "e.g. Lumina Printing & Services"
                  : "e.g. Juan Dela Cruz"
              }
              className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-semibold"
            />
          </div>

          {role === "Supplier" && (
            <div>
              <label className="font-bold text-slate-700 block mb-1">
                {t.fullNameLabel}
              </label>
              <input
                type="text"
                required
                value={contactPerson}
                onChange={(e) => setContactPerson(e.target.value)}
                placeholder="e.g. Ate Rose Santos"
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-semibold"
              />
            </div>
          )}

          <div>
            <label className="font-bold text-slate-700 block mb-1">
              {t.contactMethodLabel}
            </label>
            <div className="grid grid-cols-2 gap-2 mb-2">
              {[
                { id: "Phone", label: t.methodPhone },
                { id: "Messenger", label: t.methodMessenger }
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setContactType(m.id)}
                  className={`py-2 rounded-xl border text-[11px] font-bold ${
                    contactType === m.id
                      ? "bg-emerald-50 border-emerald-500 text-emerald-900"
                      : "bg-white border-slate-200 text-slate-600"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <input
              type="text"
              required
              value={contactValue}
              onChange={(e) => setContactValue(e.target.value)}
              placeholder={t.phoneOrMessengerPlaceholder}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-semibold"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">
              {t.createPinLabel}
            </label>
            <input
              type="password"
              minLength={4}
              required
              value={newPin}
              onChange={(e) => setNewPin(e.target.value)}
              placeholder={t.createPinPlaceholder}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold"
            />
          </div>

          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 space-y-2">
            <span className="text-[11px] font-extrabold text-emerald-800 block">
              {selectedSubdivision}, {selectedCity}
            </span>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-[10px] font-bold text-slate-600">
                  {t.phase}
                </label>
                <input
                  type="text"
                  required
                  value={phase}
                  onChange={(e) => setPhase(e.target.value)}
                  className="w-full mt-0.5 px-2.5 py-2 rounded-xl bg-white border border-slate-200 font-bold"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-600">
                  {t.block}
                </label>
                <input
                  type="text"
                  required
                  value={block}
                  onChange={(e) => setBlock(e.target.value)}
                  className="w-full mt-0.5 px-2.5 py-2 rounded-xl bg-white border border-slate-200 font-bold"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-600">
                  {t.lot}
                </label>
                <input
                  type="text"
                  required
                  value={lot}
                  onChange={(e) => setLot(e.target.value)}
                  className="w-full mt-0.5 px-2.5 py-2 rounded-xl bg-white border border-slate-200 font-bold"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md shadow-emerald-600/20"
          >
            {t.createAccountBtn}
          </button>
        </form>
      )}
    </div>
  );
}