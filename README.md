# AutomationExercise


## Automated Testing - Booking Flow

This project contains automated end-to-end tests developed with Playwright and TypeScript for the hotel reservation flow.
The solution was designed following clean architecture principles, reusable components, and scalable test automation practices.

---
# Tech Stack

- Playwright
- TypeScript
- Node.js
---

---

# Project Structure

```text
.
├── README.md
├── fixtures/
├── flows/
├── dto/
├── pages/
│   ├── sections/
│   ├── components/
├── test-data/
├── tests/
└── utils/
```

---

---

# Execute Tests

## Install dependencies

```bash
npm install
```

## Install Playwright browsers

```bash
npx playwright install
```

## Run all tests

```bash
npx playwright test
```

## Run headed mode

```bash
npx playwright test --headed
```

## Run specific test file

```bash
npx playwright test tests/bookings.spec.ts
```

---

# Implemented Test Cases

## 1. Booking Total Validation
Validates that:

- Room total is calculated correctly
- Cleaning fee is included
- Service fee is included
- Final UI total matches the expected calculation

## 2. Reservation Confirmation Validation
Validates that:

- Reservation form is completed successfully
- Booking confirmation message is displayed
- Check-in date matches selected date
- Check-out date matches selected date

---

# Framework Design

## Page Object Model + Sections
The UI is divided into reusable sections instead of large page classes.

Examples:
- BookingSection
- RoomsSection
- ReservationFormSection
- ReservationSummarySection
- ReservationConfirmSection

This improves maintainability and scalability.

---

# Flows Layer

Business actions are abstracted into flows to keep tests clean and readable.

Examples:
- BookingFlow
- ReservationFlow

This allows tests to focus only on validation logic.

---

# DTO Pattern

Test data is strongly typed using DTOs.

Examples:
- ReservationDatesDto
- ReservationGuestDto

This improves readability and prevents invalid data structures.

---

# External Test Data

All test data is externalized in JSON files inside:

```text
test-data/
```

This avoids hardcoded values inside the tests.

---

# Assertions

Assertions are centralized using a custom Assertions class.

Benefits:
- Cleaner tests
- Reusable validations
- Better failure diagnostics
- Descriptive error messages

Example:

```text
Check-in date must match selected date
```

---

# Enhancements

## API Validation
The positive booking flow includes backend validation using Playwright network interception.

The framework validates:
- Booking request execution
- API response status
- Successful reservation creation

---

# Stability Improvements

## Semantic Locators
Locators prioritize:
- getByRole
- getByText
- hierarchical selectors

This reduces flaky tests and improves resilience.

## Test Isolation
Each test runs independently and does not depend on execution order.

---

# Main Goals Achieved

- Readable and maintainable code
- Selector abstraction
- Clear assertions
- Test isolation
- Reusable architecture
- Externalized test data
- API validation
- Scalable automation structure