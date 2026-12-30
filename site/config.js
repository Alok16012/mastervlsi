/* Settings of the live website. Fill an address only when that server page is ready and tested.
   Empty address: the page tells people to call the office. Nothing breaks.
   Use addresses of this same website only. FORM_API is the Google link of MasterVLSI. It is safe here: it can only send a form in. Never put a password or secret key here: everyone can read this file. */
window.MV={
  LOGIN_API:'',   // student login, for example '/api/login'
  INTERN_API:'',  // free internship portal. Leave empty: it then uses FORM_API
  VERIFY_API:'',  // checks an internship number. Leave empty: it then uses FORM_API
  FORM_API:'https://script.google.com/macros/s/AKfycbz29a-JtQJ29zArpyyyMmPomqH6IcoTHsHfjRzW-Emv8-WN_ZZU9nkTF8yu2ju0YZZsAg/exec',    // saves every form in the private sheet of MasterVLSI
  GA:'',          // Google Analytics number (G-...), only when you run paid adverts
  PIXEL:'',       // Meta Pixel number, only for paid Facebook and Instagram adverts
  WA_FREE:['https://chat.whatsapp.com/Dx6R8bXKB4y66GclHVAQU8', 'https://chat.whatsapp.com/G1fkwZG8MydKns8VulFcqK', 'https://chat.whatsapp.com/GAxfp9p0Op4CTXVwfJAsQL'],   // WhatsApp groups, free internship. The first one is the main button
 WA_PAID:['https://chat.whatsapp.com/BQ9421VranAAWfFjV8Jaa9', 'https://chat.whatsapp.com/EeAbEB2qVFxAFtA5Fw8wV4', 'https://chat.whatsapp.com/Kh8Xn6RfgM61e3Hpfr8ydn'],   // paid internship
 APP_FILE:'app/MasterVLSI.exe'
};
