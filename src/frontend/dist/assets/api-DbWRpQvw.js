import { M as MOCK_DRIVERS, j as MOCK_RIDES, i as MOCK_CUSTOMERS } from "./mockData-CdDI5pk5.js";
const DELAY = (ms = 800) => new Promise((res) => setTimeout(res, ms));
async function loginCustomer(phone, _password) {
  await DELAY();
  const found = MOCK_CUSTOMERS.find((c) => c.phone === phone);
  return found ?? MOCK_CUSTOMERS[0];
}
async function signupCustomer(name, phone, email) {
  await DELAY();
  const newCustomer = {
    id: `cust_${Date.now()}`,
    name,
    phone,
    email,
    walletBalance: 100,
    // welcome bonus
    rating: 5,
    totalRides: 0,
    savedPlaces: [],
    recentSearches: [],
    joinedAt: Date.now()
  };
  return newCustomer;
}
async function loginDriver(phone, activationCode) {
  await DELAY();
  const found = MOCK_DRIVERS.find(
    (d) => d.phone === phone && d.activationCode === activationCode
  );
  return found ?? MOCK_DRIVERS[0];
}
async function getCustomerRides(customerId) {
  await DELAY(600);
  return MOCK_RIDES.filter((r) => r.customerId === customerId);
}
async function getDriverRides(driverId) {
  await DELAY(600);
  return MOCK_RIDES.filter((r) => r.driverId === driverId);
}
async function updateDriverStatus(driverId, status) {
  await DELAY(300);
  const driver = MOCK_DRIVERS.find((d) => d.id === driverId);
  if (driver) driver.status = status;
}
async function getNearbyDrivers(_lat, _lng) {
  await DELAY(400);
  return MOCK_DRIVERS.filter((d) => d.status === "Online");
}
export {
  getCustomerRides as a,
  loginDriver as b,
  getDriverRides as c,
  getNearbyDrivers as g,
  loginCustomer as l,
  signupCustomer as s,
  updateDriverStatus as u
};
