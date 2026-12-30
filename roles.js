// Kim neyi görür?
// ADMIN: panelin tamamı. STAFF: sadece Randevular (ekler, düzenler, siler).
// Bu liste ekranı ayarlar; asıl erişim kontrolü firestore.rules içindedir — ikisini birlikte güncelle.
export const LOGIN_DOMAIN = "enesdumanhair.com"; // girişte sadece kullanıcı adı yazılırsa sonuna eklenir: emre → emre@enesdumanhair.com
export const ADMIN_EMAILS = ["enesdumanhair@gmail.com"];
export const STAFF = {
  "emre@enesdumanhair.com":  { name: "Emre Sarıkaya" },
  "sevil@enesdumanhair.com": { name: "Sevil Boztaş" }
};
