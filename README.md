# E-commerce QA Automation Framework

An end-to-end test automation project built using **JavaScript and Playwright** to automate UI and API testing of an e-commerce application.

The project follows the Page Object Model (POM) design pattern and includes positive testing, negative testing, API response validation, and automated test reporting.

## Tech Stack

| Technology | Purpose |
|---|---|
| JavaScript | Programming language |
| Node.js | JavaScript runtime |
| Playwright Test | UI and API automation framework |
| SauceDemo | E-commerce application for UI testing |
| DummyJSON | Practice REST API for API testing |
| Zod | API response schema validation |
| dotenv | Environment variable management |
| Git & GitHub | Version control and project hosting |

## Project Structure

```text
ecommerce-qa-automation/
│
├── pages/
│   ├── LoginPage.js
│   ├── ProductsPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
│
├── tests/
│   ├── api/
│   │   └── products.api.spec.js
│   ├── login.spec.js
│   ├── products.spec.js
│   ├── cart.spec.js
│   └── checkout.spec.js
│
├── test-data/
│   └── productData.js
│
├── utils/
│   ├── productSchema.js
│   └── productsApi.js
│
├── .env.example
├── .gitignore
├── playwright.config.js
├── package.json
└── README.md
```

## Prerequisites

Install the following before running the project:

- Node.js and npm
- Git
- Visual Studio Code (recommended)

## Getting Started

**1. Clone the repository**

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

**2. Navigate to the project directory**

```bash
cd ecommerce-qa-automation
```

**3. Install dependencies**

```bash
npm install
```

**4. Install Playwright browser**

```bash
npx playwright install chromium
```

**5. Configure environment variables**

Create a `.env` file in the project root using `.env.example` as a reference.

```env
API_BASE_URL=https://dummyjson.com
```

## Running Tests

**Run all tests**

```bash
npx playwright test
```

**Run UI tests**

```bash
npx playwright test tests/login.spec.js
npx playwright test tests/products.spec.js
npx playwright test tests/cart.spec.js
npx playwright test tests/checkout.spec.js
```

**Run API tests**

```bash
npx playwright test tests/api/products.api.spec.js
```

**Run tests in headed mode**

```bash
npx playwright test --headed
```

**Run a specific test case**

```bash
npx playwright test --grep "TC_API_001"
```

**View HTML test report**

```bash
npx playwright show-report
```

## Test Coverage

### UI Automation

- Login functionality
- Product listing and sorting
- Product details
- Shopping cart operations
- Checkout information validation
- Order completion

### API Automation

- GET all products
- GET single product
- Product search
- POST new product
- PUT product update
- DELETE product
- Negative API scenarios
- HTTP response validation
- Response-time checks
- Header validation
- Schema validation using Zod

## Design Pattern

The project follows the **Page Object Model (POM)**.

Page-specific locators and actions are maintained in separate page classes, while test files contain test scenarios and assertions.

API request methods and test data are also maintained separately for better reusability and maintainability.

## Test Reports

Playwright generates an HTML report after test execution.

```bash
npx playwright show-report
```

The report provides test execution status, execution details, and failure information.

## Important Notes

- SauceDemo is used for UI automation practice.
- DummyJSON is used as a separate practice API for REST API automation.
- DummyJSON simulates POST, PUT, and DELETE operations. Changes are not permanently persisted.
- The project uses JavaScript with Playwright Test.

## Author

**Rahul Choudhary**

- GitHub: https://github.com/26rahulchoudhary
- LinkedIn: https://linkedin.com/in/rahulchoudhary2610
- Portfolio: https://rahul-choudhary-portfolio.vercel.app
