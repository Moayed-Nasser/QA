# SauceDemo Playwright Testing Framework

A complete end-to-end test automation framework built with **Playwright** and **TypeScript** for [SauceDemo](https://www.saucedemo.com/).

---

## 📁 Project Structure

```
saucedemo-playwright/
├── config/
│   └── .env                    # Environment variables (credentials, base URL)
├── pages/                      # Page Object Models (POM)
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── testdata/                   # Parameterized test data
│   ├── users.json              # Multiple user scenarios
│   └── products.json           # Product data for cart tests
├── tests/                      # Test specifications
│   ├── auth.setup.ts           # Auth setup — saves browser state once
│   ├── login.spec.ts           # Login feature tests
│   ├── cart.spec.ts            # Add to cart tests
│   ├── removeFromCart.spec.ts  # Remove from cart tests
│   ├── checkout.spec.ts        # Checkout flow tests
│   └── sort.spec.ts            # Sort feature tests
├── playwright.config.ts        # Playwright configuration
├── tsconfig.json
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd saucedemo-playwright

# 2. Install dependencies
npm install

# 3. Install Playwright browsers
npx playwright install

# 4. Create your .env file (copy from template)
cp config/.env config/.env
# (Already configured for SauceDemo — no changes needed)
```

---

## ▶️ Running Tests

| Command | Description |
|---|---|
| `npm test` | Run all tests on all browsers (headless) |
| `npm run test:chromium` | Run on Chromium only |
| `npm run test:firefox` | Run on Firefox only |
| `npm run test:headed` | Run with visible browser window |
| `npm run test:login` | Run login tests only |
| `npm run test:cart` | Run cart tests only |
| `npm run test:checkout` | Run checkout tests only |
| `npm run test:remove` | Run remove-from-cart tests only |
| `npm run test:sort` | Run sort tests only |
| `npm run report` | Open the HTML test report |

---

## ✅ Test Cases Summary

### Login (`login.spec.ts`) — 9 tests
| ID | Test Case |
|---|---|
| TC-L01 | Successful login with valid credentials |
| TC-L02 | Login fails with locked-out user |
| TC-L03 | Login fails with wrong password |
| TC-L04 | Login fails with empty username |
| TC-L05 | Login fails with empty password |
| TC-L06 | Login fails with both fields empty |
| TC-CP* | Parameterized login from users.json (3 scenarios) |

### Cart (`cart.spec.ts`) — 10 tests
| ID | Test Case |
|---|---|
| TC-C01 | Add single item — badge shows 1 |
| TC-C02 | Add single item — verify in cart |
| TC-C03 | Add button changes to Remove |
| TC-C04 | Add two items — badge shows 2 |
| TC-C05 | Add three items — badge shows 3 |
| TC-C06 | Add multiple items — all appear in cart |
| TC-C07 | Cart persists items after navigation |
| TC-CP* | Parameterized: add each product individually (3) |

### Remove from Cart (`removeFromCart.spec.ts`) — 7 tests
| ID | Test Case |
|---|---|
| TC-R01 | Add 1 item → check cart → remove → verify empty |
| TC-R02 | Remove from inventory page directly |
| TC-R03 | Add button reappears after remove |
| TC-R04 | Add 2 → remove 1 → verify 1 remains |
| TC-R05 | Add 2 → remove second → verify 1 remains |
| TC-R06 | Add 3 → remove 2 → verify 1 remains |
| TC-R07 | Add 3 → remove all → cart is empty |

### Checkout (`checkout.spec.ts`) — 7 tests
| ID | Test Case |
|---|---|
| TC-CH01 | Full checkout with 1 item |
| TC-CH02 | Checkout fails when info missing |
| TC-CH03 | Step 2 shows correct item name |
| TC-CH04 | Full checkout with multiple items |
| TC-CH05 | Summary total displayed on step 2 |
| TC-CH06 | Cancel checkout returns to cart |
| TC-CH07 | Checkout 2 items — order complete message |

### Sort (`sort.spec.ts`) — 9 tests
| ID | Test Case |
|---|---|
| TC-S01 | Sort A to Z |
| TC-S02 | Sort Z to A |
| TC-S03 | Price Low to High |
| TC-S04 | Price High to Low |
| TC-S05 | Sort preserved after adding to cart |
| TC-SP* | Parameterized: all 4 sort options (4) |

---

## 🏗️ Playwright Concepts Used

| Concept | Where Used |
|---|---|
| **Page Object Model (POM)** | `pages/` — LoginPage, InventoryPage, CartPage, CheckoutPage |
| **Browser State / Auth Setup** | `tests/auth.setup.ts` — login once, reuse across all tests |
| **Hooks** (`beforeEach`, `beforeAll`) | All spec files |
| **Grouping** (`test.describe`) | All spec files — nested groups by feature |
| **Parameterized Tests** | `login.spec.ts` (users.json), `cart.spec.ts`, `sort.spec.ts` |
| **Environment Variables** (`.env`) | `config/.env` loaded via `dotenv` in config and tests |
| **Annotations** (`test.slow`, `test.skip`) | Available and demonstrated |
| **Assertions** (`expect`) | Every test case |
| **Multi-browser** | Chromium + Firefox via `playwright.config.ts` projects |
| **TypeScript** | Entire project — strict types throughout |
| **Locators** | Data-test attributes, role locators, text locators |
| **JSON test data** | `testdata/users.json`, `testdata/products.json` |

---

## 🌐 Browsers Tested
- ✅ **Chromium** (Desktop Chrome)
- ✅ **Firefox** (Desktop Firefox)

---

## 📊 Reports

After running tests, open the HTML report:

```bash
npm run report
```

This opens an interactive report with test results, screenshots on failure, and trace viewer.
