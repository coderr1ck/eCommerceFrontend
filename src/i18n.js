import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Translation resources - English and Hindi
const resources = {
  en: {
    translation: {
      // Navbar
      brand: "AgroShop",
      login: "Login",
      logout: "Logout",
      cart: "Cart",
      profile: "Profile",
      menu: "Menu",
      
      // Language
      language: "EN",
      switchLang: "हिंदी",
      
      // Login Page
      loginTitle: "Welcome Back",
      loginSubtitle: "Sign in to your account",
      loginWithGoogle: "Continue with Google",
      or: "OR",
      email: "Email",
      emailPlaceholder: "Enter your email",
      password: "Password",
      passwordPlaceholder: "Enter your password",
      loggingIn: "Signing in...",
      noAccount: "Don't have an account?",
      register: "Register",
      emailRequired: "Email is required",
      emailInvalid: "Invalid email address",
      passwordRequired: "Password is required",
      passwordMinLength: "Password must be at least 6 characters",
      
      // Register Page
      registerTitle: "Create Account",
      registerSubtitle: "Join us and start shopping",
      registerWithGoogle: "Sign up with Google",
      username: "Username",
      usernamePlaceholder: "Enter your username",
      usernameRequired: "Username is required",
      usernameMinLength: "Username must be at least 3 characters",
      confirmPassword: "Confirm Password",
      confirmPasswordPlaceholder: "Confirm your password",
      confirmPasswordRequired: "Please confirm your password",
      passwordsMismatch: "Passwords do not match",
      registering: "Creating account...",
      haveAccount: "Already have an account?",
      registrationFailed: "Registration failed. Please try again.",
      
      // Hero Banner
      heroTitle: "Fresh From Farm to Your Door",
      heroSubtitle: "Discover the finest agricultural products sourced directly from local farmers. Quality you can trust, prices you'll love.",
      heroButton: "Shop Now",
      
      // Products Section
      ourProducts: "Our Products",
      productsSubtitle: "Handpicked quality products for you",
      viewMore: "View All Products",
      addToCart: "Add to Cart",
      outOfStock: "Out of Stock",
      lowStock: "Only {{count}} left",
      errorLoading: "Failed to load. Please try again.",
      retry: "Retry",
      
      // Footer
      footerAbout: "About Us",
      footerAboutText: "AgroShop connects farmers directly with consumers, ensuring fresh produce and fair prices for everyone.",
      footerQuickLinks: "Quick Links",
      footerHome: "Home",
      footerProducts: "Products",
      footerContact: "Contact",
      footerFAQ: "FAQ",
      footerContactUs: "Contact Us",
      footerEmail: "support@agroshop.com",
      footerPhone: "+91 98765 43210",
      footerRights: "All rights reserved.",
      
      // Products (sample)
      productWheat: "Organic Wheat",
      productRice: "Basmati Rice",
      productVegetables: "Fresh Vegetables",
      productFruits: "Seasonal Fruits",
      
      // Drawer Navigation
      home: "Home",
      shop: "Shop",
      myOrders: "My Orders",
      orders: "Orders",
      manageProducts: "Manage Products",
      payments: "Payments",
      user: "User",
      
      // Shop Page
      shopSubtitle: "Browse our collection of fresh products",
      categories: "Categories",
      allCategories: "All Categories",
      clearAll: "Clear All",
      filters: "Filters",
      productsFound: "products found",
      filterActive: "Filter active",
      clear: "Clear",
      noProductsFound: "No products found",
      clearFilters: "Clear Filters",
      searchProducts: "Search products...",
      searchPlaceholder: "Search...",
      
      // Orders Page
      ordersSubtitle: "Track and manage your orders",
      searchOrders: "Search orders...",
      noOrdersFound: "No orders found",
      orderId: "Order ID",
      status: "Status",
      total: "Total",
      actions: "Actions",
      viewDetails: "View Details",
      
      // Order Details Page
      orderDetails: "Order Details",
      backToOrders: "Back to Orders",
      orderItems: "Order Items",
      noItemsFound: "No items found",
      product: "Product",
      quantity: "Quantity",
      itemTotal: "Item Total",
      orderSummary: "Order Summary",
      itemsCount: "Items",
      totalQuantity: "Total Quantity",
      grandTotal: "Grand Total",
      
      // Order Status
      statusCreated: "Created",
      statusPartialPayment: "Partial Payment",
      statusPaymentCompleted: "Payment Completed",
      statusPending: "Pending",
      statusSuccess: "Success",
      statusFailed: "Failed",
      inStock: "In Stock",
      
      // Admin - Manage Products
      manageProductsSubtitle: "Add, edit, and manage your product catalog",
      addProduct: "Add Product",
      addCategory: "Add Category",
      editProduct: "Edit Product",
      deleteProduct: "Delete Product",
      deleteProductMessage: "Are you sure you want to delete \"{{name}}\"? This action cannot be undone.",
      productName: "Product Name",
      categoryName: "Category Name",
      category: "Category",
      selectCategory: "Select a category",
      description: "Description",
      price: "Price",
      stock: "Stock",
      name: "Name",
      nameRequired: "Name is required",
      categoryRequired: "Category is required",
      invalidPrice: "Invalid price",
      invalidStock: "Invalid stock",
      saving: "Saving...",
      create: "Create",
      update: "Update",
      edit: "Edit",
      delete: "Delete",
      cancel: "Cancel",
      
      // Admin - Payments
      paymentsSubtitle: "Check payment status and manage transactions",
      checkPaymentStatus: "Check Payment Status",
      paymentId: "Payment ID",
      enterPaymentId: "Enter payment ID...",
      paymentIdRequired: "Payment ID is required",
      checking: "Checking...",
      checkStatus: "Check Status",
      failedToCheckStatus: "Failed to check status",
      paymentDetails: "Payment Details",
      checkedAt: "Checked At",
      paymentIntegration: "Razorpay Integration",
      paymentIntegrationInfo: "This page allows you to check payment status. Full payment integration endpoints:",
      razorpayWebhook: "Webhook",
      paymentCallback: "Callback",
      initiatePayment: "Initiate",
      
      // Pagination
      previous: "Previous",
      next: "Next",
      showingPage: "Showing page",
      of: "of",
      items: "items",
      
      // Table
      noDataFound: "No data found",
      
      // Confirm Dialog
      confirmDelete: "Confirm Delete",
      confirmDeleteMessage: "Are you sure you want to delete this item? This action cannot be undone.",
      deleting: "Deleting...",
      
      // Cart Page
      cartEmpty: "Your cart is empty",
      cartEmptyMessage: "Looks like you haven't added anything to your cart yet",
      continueShopping: "Continue Shopping",
      clearCart: "Clear Cart",
      item: "item",
      itemPlural: "items",
      each: "each",
      subtotal: "Subtotal",
      shipping: "Shipping",
      free: "Free",
      proceedToCheckout: "Proceed to Checkout",
      taxIncluded: "Tax included",
      remove: "Remove",
      yourCart: "Your Cart",
      addedToCart: "Added to cart",
      maxStockReached: "Maximum stock reached ({{stock}} available)",
      maxInCart: "Max in cart",
      inCart: "In Cart",
      pay: "Pay",
      
      // Checkout Page
      checkout: "Checkout",
      checkoutSubtitle: "Complete your order details",
      customerInfo: "Customer Information",
      customerName: "Full Name",
      customerPhone: "Phone Number",
      namePlaceholder: "Enter your full name",
      phonePlaceholder: "Enter 10-digit phone number",
      nameRequired: "Name is required",
      nameMinLength: "Name must be at least 2 characters",
      phoneRequired: "Phone number is required",
      phoneInvalid: "Enter a valid 10-digit Indian phone number",
      placeOrder: "Place Order",
      placingOrder: "Placing Order...",
      orderCreationFailed: "Failed to create order. Please try again.",
      backToCart: "Back to Cart",
      
      // Payment Page
      payment: "Payment",
      paymentSubtitle: "Complete your payment",
      orderTotal: "Order Total",
      paidAmount: "Paid Amount",
      remainingAmount: "Remaining Amount",
      paymentAmount: "Payment Amount",
      amountToPay: "Amount to Pay (₹)",
      enterAmount: "Enter amount",
      amountRequired: "Amount is required",
      amountInvalid: "Enter a valid amount",
      selectPaymentMethod: "Select Payment Method",
      onlinePayment: "Online Payment",
      offlinePayment: "Cash / Offline",
      onlinePaymentDesc: "Pay securely via Razorpay",
      offlinePaymentDesc: "Pay in cash on delivery",
      payWithRazorpay: "Pay with Razorpay",
      confirmPayment: "Confirm Payment",
      processing: "Processing...",
      paymentSuccess: "Payment Successful!",
      redirecting: "Redirecting to your order...",
      paymentFailed: "Payment failed. Please try again.",
      razorpayLoadFailed: "Failed to load payment gateway",
      partialPaymentNote: "You can pay any amount. Remaining balance can be paid later.",
      paymentInfo: "Payment Information",
      offlinePaymentInfo: "Pay in cash when you receive your order.",
      onlinePaymentInfo: "Secure payment via UPI, cards, or net banking.",
      securePaymentNote: "All payments are secure and encrypted.",
      orderNotFound: "Order not found",
      failedToLoadOrder: "Failed to load order details",
      error: "Error"
    }
  },
  hi: {
    translation: {
      // Navbar
      brand: "एग्रोशॉप",
      login: "लॉग इन",
      logout: "लॉग आउट",
      cart: "कार्ट",
      profile: "प्रोफाइल",
      menu: "मेनू",
      
      // Language
      language: "HI",
      switchLang: "English",
      
      // Login Page
      loginTitle: "वापसी पर स्वागत है",
      loginSubtitle: "अपने खाते में साइन इन करें",
      loginWithGoogle: "Google से जारी रखें",
      or: "या",
      email: "ईमेल",
      emailPlaceholder: "अपना ईमेल दर्ज करें",
      password: "पासवर्ड",
      passwordPlaceholder: "अपना पासवर्ड दर्ज करें",
      loggingIn: "साइन इन हो रहा है...",
      noAccount: "खाता नहीं है?",
      register: "रजिस्टर करें",
      emailRequired: "ईमेल आवश्यक है",
      emailInvalid: "अमान्य ईमेल पता",
      passwordRequired: "पासवर्ड आवश्यक है",
      passwordMinLength: "पासवर्ड कम से कम 6 अक्षर का होना चाहिए",
      
      // Register Page
      registerTitle: "खाता बनाएं",
      registerSubtitle: "हमसे जुड़ें और खरीदारी शुरू करें",
      registerWithGoogle: "Google से साइन अप करें",
      username: "उपयोगकर्ता नाम",
      usernamePlaceholder: "अपना उपयोगकर्ता नाम दर्ज करें",
      usernameRequired: "उपयोगकर्ता नाम आवश्यक है",
      usernameMinLength: "उपयोगकर्ता नाम कम से कम 3 अक्षर का होना चाहिए",
      confirmPassword: "पासवर्ड की पुष्टि करें",
      confirmPasswordPlaceholder: "अपने पासवर्ड की पुष्टि करें",
      confirmPasswordRequired: "कृपया अपने पासवर्ड की पुष्टि करें",
      passwordsMismatch: "पासवर्ड मेल नहीं खाते",
      registering: "खाता बनाया जा रहा है...",
      haveAccount: "पहले से खाता है?",
      registrationFailed: "पंजीकरण विफल। कृपया पुनः प्रयास करें।",
      
      // Hero Banner
      heroTitle: "खेत से सीधे आपके घर तक",
      heroSubtitle: "स्थानीय किसानों से सीधे प्राप्त बेहतरीन कृषि उत्पादों की खोज करें। विश्वसनीय गुणवत्ता, बेहतरीन कीमत।",
      heroButton: "अभी खरीदें",
      
      // Products Section
      ourProducts: "हमारे उत्पाद",
      productsSubtitle: "आपके लिए चुने हुए गुणवत्ता वाले उत्पाद",
      viewMore: "सभी उत्पाद देखें",
      addToCart: "कार्ट में डालें",
      outOfStock: "स्टॉक में नहीं",
      lowStock: "केवल {{count}} बचे",
      errorLoading: "लोड करने में विफल। कृपया पुनः प्रयास करें।",
      retry: "पुनः प्रयास करें",
      
      // Footer
      footerAbout: "हमारे बारे में",
      footerAboutText: "एग्रोशॉप किसानों को सीधे उपभोक्ताओं से जोड़ता है, ताज़ा उत्पाद और सभी के लिए उचित मूल्य सुनिश्चित करता है।",
      footerQuickLinks: "त्वरित लिंक",
      footerHome: "होम",
      footerProducts: "उत्पाद",
      footerContact: "संपर्क",
      footerFAQ: "सवाल-जवाब",
      footerContactUs: "संपर्क करें",
      footerEmail: "support@agroshop.com",
      footerPhone: "+91 98765 43210",
      footerRights: "सर्वाधिकार सुरक्षित।",
      
      // Products (sample)
      productWheat: "जैविक गेहूं",
      productRice: "बासमती चावल",
      productVegetables: "ताज़ी सब्जियां",
      productFruits: "मौसमी फल",
      
      // Drawer Navigation
      home: "होम",
      shop: "दुकान",
      myOrders: "मेरे ऑर्डर",
      orders: "ऑर्डर",
      manageProducts: "उत्पाद प्रबंधन",
      payments: "भुगतान",
      user: "उपयोगकर्ता",
      
      // Shop Page
      shopSubtitle: "हमारे ताज़ा उत्पादों का संग्रह देखें",
      categories: "श्रेणियां",
      allCategories: "सभी श्रेणियां",
      clearAll: "सभी साफ करें",
      filters: "फ़िल्टर",
      productsFound: "उत्पाद मिले",
      filterActive: "फ़िल्टर सक्रिय",
      clear: "साफ करें",
      noProductsFound: "कोई उत्पाद नहीं मिला",
      clearFilters: "फ़िल्टर साफ करें",
      searchProducts: "उत्पाद खोजें...",
      searchPlaceholder: "खोजें...",
      
      // Orders Page
      ordersSubtitle: "अपने ऑर्डर ट्रैक और प्रबंधित करें",
      searchOrders: "ऑर्डर खोजें...",
      noOrdersFound: "कोई ऑर्डर नहीं मिला",
      orderId: "ऑर्डर आईडी",
      status: "स्थिति",
      total: "कुल",
      actions: "कार्य",
      viewDetails: "विवरण देखें",
      
      // Order Details Page
      orderDetails: "ऑर्डर विवरण",
      backToOrders: "ऑर्डर पर वापस",
      orderItems: "ऑर्डर आइटम",
      noItemsFound: "कोई आइटम नहीं मिला",
      product: "उत्पाद",
      quantity: "मात्रा",
      itemTotal: "आइटम कुल",
      orderSummary: "ऑर्डर सारांश",
      itemsCount: "आइटम",
      totalQuantity: "कुल मात्रा",
      grandTotal: "कुल योग",
      
      // Order Status
      statusCreated: "बनाया गया",
      statusPartialPayment: "आंशिक भुगतान",
      statusPaymentCompleted: "भुगतान पूर्ण",
      statusPending: "लंबित",
      statusSuccess: "सफल",
      statusFailed: "विफल",
      inStock: "स्टॉक में",
      
      // Admin - Manage Products
      manageProductsSubtitle: "अपने उत्पाद कैटलॉग जोड़ें, संपादित करें और प्रबंधित करें",
      addProduct: "उत्पाद जोड़ें",
      addCategory: "श्रेणी जोड़ें",
      editProduct: "उत्पाद संपादित करें",
      deleteProduct: "उत्पाद हटाएं",
      deleteProductMessage: "क्या आप वाकई \"{{name}}\" को हटाना चाहते हैं? यह क्रिया पूर्ववत नहीं की जा सकती।",
      productName: "उत्पाद का नाम",
      categoryName: "श्रेणी का नाम",
      category: "श्रेणी",
      selectCategory: "श्रेणी चुनें",
      description: "विवरण",
      price: "कीमत",
      stock: "स्टॉक",
      name: "नाम",
      nameRequired: "नाम आवश्यक है",
      categoryRequired: "श्रेणी आवश्यक है",
      invalidPrice: "अमान्य कीमत",
      invalidStock: "अमान्य स्टॉक",
      saving: "सहेजा जा रहा है...",
      create: "बनाएं",
      update: "अपडेट करें",
      edit: "संपादित करें",
      delete: "हटाएं",
      cancel: "रद्द करें",
      
      // Admin - Payments
      paymentsSubtitle: "भुगतान स्थिति जांचें और लेनदेन प्रबंधित करें",
      checkPaymentStatus: "भुगतान स्थिति जांचें",
      paymentId: "भुगतान आईडी",
      enterPaymentId: "भुगतान आईडी दर्ज करें...",
      paymentIdRequired: "भुगतान आईडी आवश्यक है",
      checking: "जांच हो रही है...",
      checkStatus: "स्थिति जांचें",
      failedToCheckStatus: "स्थिति जांचने में विफल",
      paymentDetails: "भुगतान विवरण",
      checkedAt: "जांच का समय",
      paymentIntegration: "Razorpay एकीकरण",
      paymentIntegrationInfo: "यह पृष्ठ आपको भुगतान स्थिति जांचने की अनुमति देता है। पूर्ण भुगतान एकीकरण एंडपॉइंट:",
      razorpayWebhook: "वेबहुक",
      paymentCallback: "कॉलबैक",
      initiatePayment: "आरंभ करें",
      
      // Pagination
      previous: "पिछला",
      next: "अगला",
      showingPage: "पृष्ठ दिखा रहे हैं",
      of: "का",
      items: "आइटम",
      
      // Table
      noDataFound: "कोई डेटा नहीं मिला",
      
      // Confirm Dialog
      confirmDelete: "हटाने की पुष्टि करें",
      confirmDeleteMessage: "क्या आप वाकई इस आइटम को हटाना चाहते हैं? यह क्रिया पूर्ववत नहीं की जा सकती।",
      deleting: "हटाया जा रहा है...",
      
      // Cart Page
      cartEmpty: "आपका कार्ट खाली है",
      cartEmptyMessage: "ऐसा लगता है कि आपने अभी तक अपने कार्ट में कुछ नहीं जोड़ा है",
      continueShopping: "खरीदारी जारी रखें",
      clearCart: "कार्ट खाली करें",
      item: "आइटम",
      itemPlural: "आइटम",
      each: "प्रति",
      subtotal: "उपकुल",
      shipping: "शिपिंग",
      free: "मुफ्त",
      proceedToCheckout: "चेकआउट करें",
      taxIncluded: "कर शामिल",
      remove: "हटाएं",
      yourCart: "आपका कार्ट",
      addedToCart: "कार्ट में जोड़ा गया",
      maxStockReached: "अधिकतम स्टॉक पहुँच गया ({{stock}} उपलब्ध)",
      maxInCart: "कार्ट में अधिकतम",
      inCart: "कार्ट में",
      pay: "भुगतान करें",
      
      // Checkout Page
      checkout: "चेकआउट",
      checkoutSubtitle: "अपने ऑर्डर की जानकारी पूरी करें",
      customerInfo: "ग्राहक जानकारी",
      customerName: "पूरा नाम",
      customerPhone: "फोन नंबर",
      namePlaceholder: "अपना पूरा नाम दर्ज करें",
      phonePlaceholder: "10 अंकों का फोन नंबर दर्ज करें",
      nameRequired: "नाम आवश्यक है",
      nameMinLength: "नाम कम से कम 2 अक्षर का होना चाहिए",
      phoneRequired: "फोन नंबर आवश्यक है",
      phoneInvalid: "वैध 10 अंकों का भारतीय फोन नंबर दर्ज करें",
      placeOrder: "ऑर्डर करें",
      placingOrder: "ऑर्डर हो रहा है...",
      orderCreationFailed: "ऑर्डर बनाने में विफल। कृपया पुनः प्रयास करें।",
      backToCart: "कार्ट पर वापस",
      
      // Payment Page
      payment: "भुगतान",
      paymentSubtitle: "अपना भुगतान पूरा करें",
      orderTotal: "ऑर्डर कुल",
      paidAmount: "भुगतान की गई राशि",
      remainingAmount: "शेष राशि",
      paymentAmount: "भुगतान राशि",
      amountToPay: "भुगतान राशि (₹)",
      enterAmount: "राशि दर्ज करें",
      amountRequired: "राशि आवश्यक है",
      amountInvalid: "वैध राशि दर्ज करें",
      selectPaymentMethod: "भुगतान विधि चुनें",
      onlinePayment: "ऑनलाइन भुगतान",
      offlinePayment: "नकद / ऑफलाइन",
      onlinePaymentDesc: "Razorpay के माध्यम से सुरक्षित भुगतान",
      offlinePaymentDesc: "डिलीवरी पर नकद भुगतान",
      payWithRazorpay: "Razorpay से भुगतान करें",
      confirmPayment: "भुगतान की पुष्टि करें",
      processing: "प्रोसेस हो रहा है...",
      paymentSuccess: "भुगतान सफल!",
      redirecting: "आपके ऑर्डर पर रीडायरेक्ट हो रहा है...",
      paymentFailed: "भुगतान विफल। कृपया पुनः प्रयास करें।",
      razorpayLoadFailed: "पेमेंट गेटवे लोड करने में विफल",
      partialPaymentNote: "आप कोई भी राशि दे सकते हैं। शेष राशि बाद में दी जा सकती है।",
      paymentInfo: "भुगतान जानकारी",
      offlinePaymentInfo: "ऑर्डर प्राप्त होने पर नकद भुगतान करें।",
      onlinePaymentInfo: "UPI, कार्ड या नेट बैंकिंग के माध्यम से सुरक्षित भुगतान।",
      securePaymentNote: "सभी भुगतान सुरक्षित और एन्क्रिप्टेड हैं।",
      orderNotFound: "ऑर्डर नहीं मिला",
      failedToLoadOrder: "ऑर्डर विवरण लोड करने में विफल",
      error: "त्रुटि"
    }
  }
};

i18n
  .use(LanguageDetector)      // Detects user's browser language
  .use(initReactI18next)      // Connects i18next to React
  .init({
    resources,
    fallbackLng: 'en',        // Default language if detection fails
    interpolation: {
      escapeValue: false      // React already escapes values
    }
  });

export default i18n;