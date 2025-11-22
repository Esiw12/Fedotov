export const getUsers = () => {
  const users = localStorage.getItem('users');
  return users ? JSON.parse(users) : [];
};

export const saveUser = (user) => {
  const users = getUsers();
  const exists = users.find(u => u.email === user.email);
  if (!exists) {
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
  }
  return user;
};

export const getUserByEmail = (email) => {
  const users = getUsers();
  return users.find(u => u.email === email);
};

export const getOrders = (userId) => {
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  return orders.filter(o => o.userId === userId);
};

export const saveOrder = (order) => {
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  orders.push(order);
  localStorage.setItem('orders', JSON.stringify(orders));
  return order;
};