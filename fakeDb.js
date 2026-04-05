const bcrypt = require("bcryptjs");

// Dữ liệu mặc định
let users = [];
let products = [];
let deposits = [];

// Khởi tạo dữ liệu mẫu
function initData() {
  // Hash mật khẩu admin123
  const hashedAdmin = bcrypt.hashSync("admin123", 10);
  users.push({
    id: "1",
    username: "admin",
    password: hashedAdmin,
    email: "admin@shop.com",
    phone: "0987654321",
    balance: 9999999,
    purchaseHistory: [],
    isAdmin: true,
    registeredDate: new Date().toISOString(),
    avatar:
      "https://ui-avatars.com/api/?background=ff88bb&color=fff&rounded=true&size=100&fontsize=0.33&bold=true&name=Admin",
    coverPhoto:
      "https://via.placeholder.com/900x200/1e1b3a/ff88bb?text=Cover+Image",
    verified: true,
    musicUrl: "",
  });
  users.push({
    id: "2",
    username: "user1",
    password: bcrypt.hashSync("123456", 10),
    email: "user1@test.com",
    phone: "",
    balance: 2000,
    purchaseHistory: [],
    isAdmin: false,
    registeredDate: new Date().toISOString(),
    avatar:
      "https://ui-avatars.com/api/?background=ff88bb&color=fff&rounded=true&size=100&fontsize=0.33&bold=true&name=User1",
    coverPhoto:
      "https://via.placeholder.com/900x200/1e1b3a/ff88bb?text=Cover+Image",
    verified: false,
    musicUrl: "",
  });

  products.push({
    id: "1",
    name: "Code Tool Auto Like FB",
    price: 50000,
    category: "python",
    icon: "fab fa-python",
    desc: "Tool tăng like facebook tự động",
    downloadLink: "https://drive.google.com/uc?export=download&id=1abc",
    demoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
  });
  products.push({
    id: "2",
    name: "Website Bán Hàng MMO",
    price: 199000,
    category: "website",
    icon: "fas fa-globe",
    desc: "Full code PHP + MySQL",
    downloadLink: "https://github.com/example/project/archive/main.zip",
    demoUrl: "https://via.placeholder.com/800x400?text=Demo+Website",
  });
  products.push({
    id: "3",
    name: "Thiệp Tình Yêu 3D",
    price: 25000,
    category: "love",
    icon: "fas fa-heart",
    desc: "Gửi người ấy",
    downloadLink: "https://example.com/love.zip",
    demoUrl:
      "https://cdn.pixabay.com/video/2023/02/07/149847-792662592_large.mp4",
  });
}

initData();

// Helper functions
function findUserByUsername(username) {
  return users.find((u) => u.username === username);
}
function findUserById(id) {
  return users.find((u) => u.id === id);
}
function updateUser(updatedUser) {
  const index = users.findIndex((u) => u.id === updatedUser.id);
  if (index !== -1) users[index] = updatedUser;
}
function addUser(user) {
  users.push(user);
}
function getAllUsers() {
  return users.map((u) => {
    const { password, ...rest } = u;
    return rest;
  });
}
function findProductById(id) {
  return products.find((p) => p.id === id);
}
function getAllProducts() {
  return products;
}
function addProduct(product) {
  products.push(product);
}
function deleteProductById(id) {
  products = products.filter((p) => p.id !== id);
}
function getDeposits() {
  return deposits;
}
function addDeposit(deposit) {
  deposits.push(deposit);
}
function updateDeposit(depositId, updates) {
  const index = deposits.findIndex((d) => d.id === depositId);
  if (index !== -1) deposits[index] = { ...deposits[index], ...updates };
}
function findDepositById(id) {
  return deposits.find((d) => d.id === id);
}

module.exports = {
  users,
  products,
  deposits,
  findUserByUsername,
  findUserById,
  updateUser,
  addUser,
  getAllUsers,
  findProductById,
  getAllProducts,
  addProduct,
  deleteProductById,
  getDeposits,
  addDeposit,
  updateDeposit,
  findDepositById,
};
