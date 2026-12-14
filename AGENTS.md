# Project architecture rules

- Keep sign-in and create-account paths as routes backed by the shared `Login` page, so account behavior stays consistent.
- Route cash-donation calls through the shared UPI payment section, while keeping in-kind need fulfillment as pledges, so financial and goods donations remain distinct.