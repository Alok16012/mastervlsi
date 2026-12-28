/* Settings of the live website. Fill an address only when that server page is ready and tested.
   Empty address: the page tells people to call the office. Nothing breaks.
   Use addresses of this same website only. FORM_API may also be the Google link of the "registrations" folder. Never put a password or secret key here: everyone can read this file. */
window.MV={
  LOGIN_API:'',   // student login, for example '/api/login'
  INTERN_API:'',  // free internship portal. Leave empty: it then uses FORM_API
  VERIFY_API:'',  // checks an internship number. Leave empty: it then uses FORM_API
  FORM_API:'',    // saves the register form in the database, for example '/api/lead'
  APP_FILE:'app/MasterVLSI.exe'
};
