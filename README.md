# Cypress Automation Test

This project contains automated end-to-end tests using **Cypress** for the DemoQA Web Tables feature.  
The automation validates user registration functionality using **data-driven testing with CSV**.

---
## Prerequisites

Make sure the following tools are installed on your system:

- Node.js
- npm (comes with Node.js)

To verify the installation, run:
node -v
npm -v

---
## Install Dependencies

Before running the automation test, install all required dependencies:
npm install
---

## Running Automation Test (Interactive Mode)

To run the tests using the Cypress Test Runner interface:
npx cypress open

Steps:
1. Select **E2E Testing**
2. Choose a browser (for example **Chrome**)
3. Select the test file you want to execute.

---
## Running Automation Test (Headless Mode)

To run all automation tests directly from the terminal:
npx cypress run

This will execute all test cases located in the Cypress test folder.

---
## Test Location

All automation test scripts are located in:
cypress/e2e

Example test files included in this project:

- `registerUser.cy.js` → Register users using CSV data
- `resizable.cy.js` → Validate resizable element interaction

---
## Notes

This automation project demonstrates:

- End-to-end automation testing using Cypress
- Data-driven testing using CSV
- Positive and negative test scenarios
- Basic UI interaction testing