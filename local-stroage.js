const addToLocal = () => {
  const number = Math.ceil(Math.random() * 100);
  console.log(number);
  localStorage.setItem('number', number);
};
const setObjectTools = () => {
  const customer = { name: 'maya', products: 3, price: 100 };
  const cunstomerJson = JSON.stringify(customer);
  localStorage.setItem('customer', cunstomerJson);
};
const readObject = () => {
  const customerJson = localStorage.getItem('customer');
  const customer = JSON.parse(customerJson);
  console.log(customer.name);
};
