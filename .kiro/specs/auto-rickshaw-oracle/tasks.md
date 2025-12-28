# Implementation Plan: Auto Rickshaw Oracle

## Overview
This implementation plan converts the Auto Rickshaw Oracle design into actionable coding tasks. Each task builds incrementally on previous tasks, with no orphaned code. The plan focuses on core functionality first, with testing as optional sub-tasks.

---

## Tasks

- [ ] 1. Set up project structure and initialize core modules
  - Create project directory structure (src/, tests/, assets/)
  - Create main HTML file with basic structure
  - Create main JavaScript file with module exports
  - Create CSS file with basic styling
  - Initialize rules data from product.md
  - _Requirements: 1.1, 7.1, 7.2, 7.3_

- [ ] 2. Implement Rules Engine component
  - Create RulesEngine class with all rule accessors
  - Load base fare, per-km rates, surcharge percentages
  - Implement time-based logic (isPeakHour, isNightTime, isMonsoonSeason)
  - Implement zone-based distance ranges
  - _Requirements: 2.1, 2.2, 2.3, 2.4_

- [ ]* 2.1 Write property test for Rules Engine consistency
  - **Feature: auto-rickshaw-oracle, Property 1: Fare Calculation Consistency**
  - **Validates: Requirements 2.1, 2.2, 2.3, 2.4**

- [ ] 3. Implement Fare Calculator component
  - Create FareCalculator class with calculateFare method
  - Implement distance estimation logic (zone-based)
  - Implement surcharge calculation (night, peak hour, monsoon, toll)
  - Calculate min/max fare range (±10%)
  - Return structured fare breakdown
  - _Requirements: 2.1, 2.2, 2.3, 2.4_

- [ ]* 3.1 Write property test for Surcharge Application
  - **Feature: auto-rickshaw-oracle, Property 2: Surcharge Application Correctness**
  - **Validates: Requirements 2.3, 4.5**

- [ ]* 3.2 Write property test for Fare Range Validity
  - **Feature: auto-rickshaw-oracle, Property 3: Fare Range Validity**
  - **Validates: Requirements 3.1, 3.2**

- [ ]* 3.3 Write property test for Distance Estimation Bounds
  - **Feature: auto-rickshaw-oracle, Property 6: Distance Estimation Bounds**
  - **Validates: Requirements 2.2**

- [ ]* 3.4 Write property test for Peak Hour Surcharge
  - **Feature: auto-rickshaw-oracle, Property 7: Peak Hour Surcharge Application**
  - **Validates: Requirements 2.3, 4.5**

- [ ]* 3.5 Write property test for Monsoon Surcharge
  - **Feature: auto-rickshaw-oracle, Property 8: Monsoon Surcharge Application**
  - **Validates: Requirements 2.3, 4.5**

- [ ] 4. Implement Explanation Generator component
  - Create ExplanationGenerator class
  - Generate step-by-step breakdown of fare calculation
  - Include rule references for each component
  - Format explanation with clear descriptions and amounts
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6_

- [ ]* 4.1 Write property test for Rule Reference Completeness
  - **Feature: auto-rickshaw-oracle, Property 4: Rule Reference Completeness**
  - **Validates: Requirements 4.1, 4.2, 4.6**

- [ ] 5. Implement Negotiation Advisor component
  - Create NegotiationAdvisor class
  - Calculate acceptable negotiation range (90-110%)
  - Generate negotiation tips based on local customs
  - Provide etiquette guidance
  - Include warnings for when NOT to negotiate
  - _Requirements: 5.1, 5.2, 5.3, 5.4_

- [ ]* 5.1 Write property test for Negotiation Range Validity
  - **Feature: auto-rickshaw-oracle, Property 5: Negotiation Range Validity**
  - **Validates: Requirements 5.1, 5.3**

- [ ] 6. Implement Input Component (UI)
  - Create HTML form with pickup location input
  - Add drop location input field
  - Add day/night radio button selection
  - Add "Calculate Fare" button
  - Implement form validation logic
  - Add error message display area
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 6.1, 6.2, 6.3_

- [ ]* 6.1 Write unit tests for Input Component validation
  - Test empty pickup location validation
  - Test empty drop location validation
  - Test same pickup/drop location warning
  - Test time selection validation
  - _Requirements: 1.1, 1.2, 1.3, 1.4_

- [ ] 7. Implement Results Display Component (UI)
  - Create results container with fare range display
  - Display minimum and maximum fare prominently
  - Show currency (₹)
  - Display fare breakdown explanation
  - Display negotiation advice section
  - Implement responsive layout for mobile
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 4.1, 5.1, 6.1, 6.2, 6.3, 6.4_

- [ ]* 7.1 Write unit tests for Results Display formatting
  - Test fare range display accuracy
  - Test explanation step formatting
  - Test negotiation advice display
  - _Requirements: 3.1, 3.2, 3.3, 3.4_

- [ ] 8. Wire components together (Main Application Logic)
  - Create main application controller
  - Connect Input Component to form submission
  - Call Fare Calculator with user inputs
  - Call Explanation Generator with calculation results
  - Call Negotiation Advisor with calculation results
  - Display results using Results Display Component
  - Handle errors and display error messages
  - _Requirements: 1.1, 1.4, 2.1, 3.1, 4.1, 5.1, 6.1, 6.3_

- [ ]* 8.1 Write integration tests for end-to-end flow
  - Test complete flow: Input → Calculation → Display
  - Test with various location combinations
  - Test with different times and dates
  - Test error handling
  - _Requirements: 1.1, 1.4, 2.1, 3.1, 4.1, 5.1_

- [ ] 9. Implement CSS styling and responsive design
  - Style input form with clean, minimal design
  - Style results display with clear hierarchy
  - Implement mobile-responsive layout
  - Add visual feedback for interactions
  - Ensure accessibility (color contrast, font sizes)
  - _Requirements: 6.1, 6.2, 6.3, 6.4_

- [ ] 10. Create comprehensive README.md
  - Document project purpose and features
  - Provide setup and installation instructions
  - Include usage examples
  - Document local rules and assumptions
  - Provide troubleshooting guide
  - _Requirements: 7.1, 7.2, 7.3_

- [ ] 11. Checkpoint - Ensure all tests pass
  - Run all property-based tests (minimum 100 iterations each)
  - Run all unit tests
  - Run all integration tests
  - Verify no errors or warnings
  - Ask user if questions arise

- [ ] 12. Manual testing and validation
  - Test with various location combinations
  - Test day and night fare calculations
  - Test peak hour surcharge application
  - Test monsoon surcharge application
  - Verify explanations reference product.md correctly
  - Verify negotiation advice is accurate
  - Test on mobile devices
  - _Requirements: 1.1, 2.1, 3.1, 4.1, 5.1, 6.1, 6.2_

- [ ] 13. Final Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.
