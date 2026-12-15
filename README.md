# Practice Software Testing – Playwright Automation Framework

## GitHub Repository
**Repository URL:** https://github.com/parvathygirijanair/Playwright-Capstone-Project


## Project Overview

This project is an end-to-end UI automation framework developed using Playwright with JavaScript and the Page Object Model (POM) design pattern.

The automation covers the main e-commerce workflows of the Practice Software Testing website, including user registration, login, product search, cart management, checkout, payment, and order confirmation.

## Application Under Test

https://practicesoftwaretesting.com/

## Technologies Used

- JavaScript
- Node.js
- Playwright
- Page Object Model (POM)
- Faker.js
- Excel (XLSX)
- dotenv
- Allure Reporting

## Framework Structure

```text
CapstonePoject/
│
├── .github/
├── fixtures/
├── pages/
├── test-data/
├── tests/
├── utils/
├── allure-report/
├── allure-results/
│
├── .env.example
├── .gitignore
├── README.md
├── package.json
├── package-lock.json
└── playwright.config.js
```

### Folder Description

- **pages/** – Contains Page Object Model classes and page locators.
- **tests/** – Contains Playwright test specifications.
- **fixtures/** – Contains reusable Playwright test fixtures.
- **test-data/** – Contains Excel test data and test attachments.
- **utils/** – Contains reusable utilities for test data generation and credential management.
- **.github/** – Contains GitHub-related configuration files.

## Test Scenarios

The framework covers the following scenarios:

1. User registration.
2. User login.
3. Home page validation.
4. Product search and selection.
5. Product details verification.
6. Shopping cart validation.
7. Checkout and billing address.
8. Payment and order confirmation.
9. Contact form submission.
10. Admin login and reports validation.

## Test Data Management

- Excel is used to maintain registration test data.
- Faker.js generates unique test data, including email addresses.
- Admin credentials are maintained separately.
- Environment configuration is managed through dotenv.
- Sensitive credentials and environment files are excluded using `.gitignore`.

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Java (required for the Allure command-line tool)

### 1. Clone the repository

```bash
git clone https://github.com/parvathygirijanair/Playwright-Capstone-Project.git
```

### 2. Navigate to the project

```bash
cd CapstonePoject
```

### 3. Install dependencies

```bash
npm install
```

### 4. Install Playwright browsers

```bash
npx playwright install chromium
```

### 5. Configure environment variables

Create a `.env` file in the project root using `.env.example` as a reference.

```env
BASE_URL=https://practicesoftwaretesting.com
```

Add your own test credentials locally where required. Do not commit passwords or credential files.

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run a specific test file:

```bash
npx playwright test tests/ecommerce.spec.js
```

## Playwright Reports

Generate and open the HTML report:

```bash
npx playwright show-report
```

## Allure Reporting

Generate the Allure report:

```bash
npx allure generate allure-results --clean -o allure-report
```

Open the report:

```bash
npx allure open allure-report
```

## Execution Results

The framework has been executed using Chromium. The latest reported Allure execution contained 10 test cases with a 100% pass rate.

## Author

Playwright UI Automation Capstone Project
