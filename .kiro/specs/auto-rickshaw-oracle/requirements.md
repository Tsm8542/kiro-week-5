# Requirements Document: Auto Rickshaw Oracle

## Introduction

Auto Rickshaw Oracle is a web-based fare estimation tool designed to help passengers understand fair auto-rickshaw fares based on local rules and regulations. Instead of relying on map-based pricing, the system calculates fares using established local guidelines, providing transparent fare ranges and step-by-step explanations that reference specific rules from the local regulatory framework.

## Glossary

- **Auto-Rickshaw**: A three-wheeled public transport vehicle commonly used in Indian cities
- **Fare**: The cost charged for a journey from pickup to drop location
- **Base Fare**: The minimum charge for starting a journey
- **Per-Kilometer Rate**: The charge applied for each kilometer traveled
- **Night Surcharge**: Additional percentage charge applied during night hours
- **Peak Hours**: Specific time periods when additional charges may apply
- **Pickup Location**: The starting point of the journey (text-based address)
- **Drop Location**: The destination point of the journey (text-based address)
- **Fair Fare Range**: The estimated minimum and maximum fare based on local rules
- **Product Knowledge Base**: The `product.md` file containing all local rules and pricing logic

## Requirements

### Requirement 1: Fare Estimation Input

**User Story:** As a passenger, I want to input my pickup and drop locations along with travel time, so that I can get an accurate fare estimate.

#### Acceptance Criteria

1. WHEN a user accesses the application THEN THE system SHALL display an input form with fields for pickup location, drop location, and time of travel
2. WHEN a user enters pickup and drop locations THEN THE system SHALL accept text input for both fields
3. WHEN a user selects the time of travel THEN THE system SHALL provide options for day or night travel
4. WHEN a user submits the form with all required fields THEN THE system SHALL process the request and calculate the fare estimate

**References: Product Knowledge Base (product.md)**

### Requirement 2: Fare Calculation Based on Local Rules

**User Story:** As a passenger, I want the fare to be calculated using established local rules, so that I understand what a fair price should be.

#### Acceptance Criteria

1. WHEN the system calculates a fare THEN THE system SHALL apply base fare from local regulations
2. WHEN the system calculates a fare THEN THE system SHALL apply per-kilometer rates from local regulations
3. WHEN the system calculates a fare for night travel THEN THE system SHALL apply night surcharge percentage from local regulations
4. WHEN the system calculates a fare THEN THE system SHALL derive all pricing logic from the product knowledge base (product.md)

**References: Product Knowledge Base (product.md)**

### Requirement 3: Fare Range Output

**User Story:** As a passenger, I want to see a fare range (minimum and maximum), so that I understand the negotiation space.

#### Acceptance Criteria

1. WHEN the system completes fare calculation THEN THE system SHALL display a minimum estimated fare
2. WHEN the system completes fare calculation THEN THE system SHALL display a maximum estimated fare
3. WHEN displaying the fare range THEN THE system SHALL show both values clearly and prominently
4. WHEN the fare range is displayed THEN THE system SHALL indicate the currency used

**References: Product Knowledge Base (product.md)**

### Requirement 4: Rule-Based Explanation

**User Story:** As a passenger, I want to see step-by-step explanation of how the fare was calculated, so that I can verify it against local rules.

#### Acceptance Criteria

1. WHEN the system displays fare results THEN THE system SHALL provide a breakdown of the calculation steps
2. WHEN providing explanation THEN THE system SHALL reference specific rules from the product knowledge base
3. WHEN providing explanation THEN THE system SHALL show base fare component
4. WHEN providing explanation THEN THE system SHALL show distance-based component
5. WHEN providing explanation THEN THE system SHALL show any applicable surcharges (night, peak hours, etc.)
6. WHEN providing explanation THEN THE system SHALL cite the exact rule or regulation being applied

**References: Product Knowledge Base (product.md)**

### Requirement 5: Negotiation Advice

**User Story:** As a passenger, I want local negotiation advice, so that I know how to interact fairly with the driver.

#### Acceptance Criteria

1. WHEN the system displays fare results THEN THE system SHALL provide negotiation guidance based on local customs
2. WHEN providing advice THEN THE system SHALL reference local practices and etiquette
3. WHEN providing advice THEN THE system SHALL suggest a reasonable negotiation range
4. WHEN providing advice THEN THE system SHALL reference the product knowledge base for local context

**References: Product Knowledge Base (product.md)**

### Requirement 6: User Interface

**User Story:** As a passenger, I want a simple and intuitive interface, so that I can quickly get a fare estimate without confusion.

#### Acceptance Criteria

1. WHEN the user accesses the application THEN THE system SHALL display a clean, minimal interface
2. WHEN the interface is displayed THEN THE system SHALL be responsive and work on mobile devices
3. WHEN the user interacts with the interface THEN THE system SHALL provide clear visual feedback
4. WHEN results are displayed THEN THE system SHALL organize information in a logical, easy-to-read format

**References: UI/UX Design**

### Requirement 7: No External Dependencies

**User Story:** As a developer, I want the system to work without external APIs, so that it can run offline and remain simple.

#### Acceptance Criteria

1. WHEN the system calculates fares THEN THE system SHALL NOT depend on external mapping APIs
2. WHEN the system operates THEN THE system SHALL NOT require paid services or subscriptions
3. WHEN the system runs THEN THE system SHALL function with only standard web technologies
4. WHEN the system is deployed THEN THE system SHALL require minimal external dependencies

**References: Technical Architecture**
