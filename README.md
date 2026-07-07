# Playwright JavaScript Automation Framework – SauceDemo

## Overview

This project is an end-to-end UI automation framework built using **Playwright** with **JavaScript** following the **Page Object Model (POM)** design pattern. It automates critical user workflows for the SauceDemo e-commerce application, including login, inventory management, cart operations, checkout, sorting, and complete purchase scenarios.

The framework emphasizes maintainability, scalability, reusable components, and clean test design using external test data, fixtures, and utility classes.

## Statistics

- **25 Automated Test Cases**
- **5 Business Modules**
- **Page Object Model (POM)**
- **Data-Driven Framework**
- **Playwright + JavaScript**

---

## Sample Test Execution

![Playwright HTML Report](docs/screenshots/html-report-dashboard.png)

![Allure Dashboard](docs/screenshots/allure-dashboard.png)

---

## Purpose

This project was built to demonstrate modern UI automation practices using Playwright and JavaScript. The focus was on building a scalable, maintainable automation framework rather than simply automating individual test cases.

---

## Key Features

- End-to-End UI Automation
- Page Object Model (POM)
- Data-Driven Testing
- JSON Test Data
- Playwright Fixtures
- Utility Classes
- HTML Reports
- Allure Reports
- Cross-Browser Testing
- Clean & Scalable Framework

---

## Tech Stack

* Playwright
* JavaScript (Node.js)
* Page Object Model (POM)
* JSON Test Data
* Playwright Fixtures
* Git & GitHub
* Visual Studio Code

---

## Skills Demonstrated

- Playwright Automation
- JavaScript
- Page Object Model (POM)
- Data-Driven Testing
- Test Automation Framework Design
- Reusable Fixtures
- Utility Classes
- Test Data Management
- Git Version Control
- HTML Reporting
- Allure Reporting

---

## Supported Browsers

- Chromium
- Firefox
- WebKit

---

## Project Structure

```text
playwright-javascript-automation-framework
│
├── pages
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   ├── CheckoutOverviewPage.js
│   ├── CheckoutCompletePage.js
│   └── POManager.js
│
├── tests
│   ├── login
│   ├── inventory
│   ├── cart
│   ├── checkout
│   └── e2e
│
├── fixtures
│   └── baseFixture.js
│
├── utils
│   ├── SortUtils.js
│   ├── PriceUtils.js
│   └── Constants.js
│
├── data
│   ├── users.json
│   ├── products.json
│   ├── checkoutData.json
│   ├── sorting.json
│   ├── messages.json
│   └── urls.json
│
├── playwright.config.js
├── package.json
├── README.md
└── .gitignore
```

---

## Test Coverage
**Total Automated Test Cases:** 25

### Login

* Valid Login
* Logout
* Invalid Username
* Invalid Password
* Empty Credentials
* Locked User

### Inventory

* Verify Products Displayed
* Sort Products (A → Z)
* Sort Products (Price Low → High)
* Add Single Product
* Add Multiple Products

### Cart

* Verify Product in Cart
* Remove Product
* Continue Shopping
* Verify Cart Badge

### Checkout

* Successful Checkout
* Missing First Name
* Missing Last Name
* Missing Postal Code
* Verify Total Price

### End-to-End

* Complete Purchase Flow
* Buy Cheapest Product
* Multiple Product Checkout
* Logout and Login Again
* Reset Application State

---

## Design Decisions

This framework was designed with the following principles:

- Separation of page actions and test logic
- Reusable Page Object Model (POM)
- Centralized Page Object Manager
- Externalized JSON test data
- Reusable Playwright fixtures
- Utility classes for sorting and price calculations
- Readable and maintainable test scripts
- BasePage implementation for reusable navigation and shared page actions (menu, cart, logout, reset app state)

---

## Installation

Clone the repository:

```bash
git clone https://github.com/patelpkhusbu/playwright-javascript-automation-framework
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

---

## Running Tests

Run all tests:

```bash
npm test
```

or

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npm run test:headed
```

or

```bash
npx playwright test --headed
```

Run Playwright UI Mode:

```bash
npm run test:ui
```

or

```bash
npx playwright test --ui
```

Run a specific test file:

```bash
npx playwright test tests/login/loginPositive.spec.js
```

---

## Reports

### Playwright HTML Report

Generate and open the Playwright HTML report:

```bash
npx playwright show-report
```

---

### Allure Report

This framework supports Allure reporting for detailed test execution analysis.

Run tests:

```bash
npm test
```

Generate Allure report:

```bash
npm run allure:generate
```

Open Allure report:

```bash
npm run allure:open
```

---

## Future Enhancements

* Jenkins CI/CD Integration
* GitHub Actions
* Cross-Browser Execution
* Parallel Test Execution
* Environment Configuration
* API Testing Integration

---

## Author

**Khushbu Patel**

Software Quality Assurance Analyst

Software Quality Assurance Analyst with hands-on experience in building scalable UI automation frameworks using Playwright and JavaScript. Passionate about test automation, framework design, and CI/CD practices.

---

