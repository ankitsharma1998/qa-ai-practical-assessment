export const TestData = {
  // Generate unique user for each test run
  generateUser: () => {
    const timestamp = Date.now();
    return {
      first_name: 'Test',
      last_name: 'User',
      dob: '1990-01-01',
      address: '123 Test Street',
      city: 'TestCity',
      state: 'TestState',
      country: 'IN',
      postcode: '400001',
      phone: '9876543210',
      email: `testuser_${timestamp}@test.com`,
      password: 'Welcome@123!',
    };
  },

  // Existing user for login tests
  existingUser: {
    email: 'customer@practicesoftwaretesting.com',
    password: 'welcome01',
  },

  // Invalid credentials
  invalidUser: {
    email: 'invalid@test.com',
    password: 'wrongpassword',
  },

  // Billing details for checkout
  billingDetails: {
    billing_address: '123 Test Street',
    billing_city: 'Mumbai',
    billing_state: 'Maharashtra',
    billing_country: 'IN',
    billing_postcode: '400001',
    payment_method: 'Cash on Delivery',
    payment_details: {},
  },

  // API base URL
  apiBaseURL: 'https://api.practicesoftwaretesting.com',
};
