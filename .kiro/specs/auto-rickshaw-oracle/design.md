# Design Document: Auto Rickshaw Oracle

## Overview

Auto Rickshaw Oracle is a web-based fare estimation system that calculates fair auto-rickshaw fares based on local regulatory rules rather than map-based pricing. The system accepts pickup location, drop location, and travel time as inputs, then calculates and displays a fare range with step-by-step explanations referencing the product knowledge base (product.md).

The architecture is intentionally simple, using vanilla HTML/CSS/JavaScript to ensure portability, offline capability, and minimal dependencies.

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Web Browser                              │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │           User Interface Layer (HTML/CSS)            │  │
│  │  - Input Form (Pickup, Drop, Time)                   │  │
│  │  - Results Display                                   │  │
│  │  - Explanation Panel                                 │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │      Business Logic Layer (JavaScript)               │  │
│  │  - Fare Calculator                                   │  │
│  │  - Rule Engine                                       │  │
│  │  - Explanation Generator                             │  │
│  │  - Negotiation Advisor                               │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │      Data Layer (In-Memory)                          │  │
│  │  - Fare Rules (from product.md)                      │  │
│  │  - Distance Estimation Data                          │  │
│  │  - Surcharge Rules                                   │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Backend**: None (client-side only)
- **Data Storage**: In-memory JavaScript objects (no database)
- **External APIs**: None
- **Deployment**: Static file hosting (GitHub Pages, Netlify, or local)

## Components and Interfaces

### 1. Input Component

**Responsibility**: Capture user input for fare estimation

**Interface**:
```javascript
class InputComponent {
  constructor(containerId)
  getPickupLocation() → string
  getDropLocation() → string
  getTravelTime() → 'day' | 'night'
  isFormValid() → boolean
  onSubmit(callback) → void
  clearForm() → void
}
```

**Data Flow**:
- User enters pickup location (text)
- User enters drop location (text)
- User selects travel time (day/night radio buttons)
- User clicks "Calculate Fare" button
- Form validation occurs
- Callback triggered with input data

### 2. Fare Calculator Component

**Responsibility**: Calculate fare based on rules from product.md

**Interface**:
```javascript
class FareCalculator {
  constructor(rulesData)
  calculateFare(pickupLocation, dropLocation, travelTime) → {
    baseFare: number,
    distanceEstimate: number,
    perKmRate: number,
    subtotal: number,
    surcharges: {
      nightSurcharge: number,
      peakHourSurcharge: number,
      monsoonSurcharge: number,
      tollCharges: number
    },
    totalSurchargePercentage: number,
    minFare: number,
    maxFare: number,
    currency: string
  }
  estimateDistance(pickup, drop) → number
  getApplicableSurcharges(travelTime, date) → object
}
```

**Calculation Logic**:
1. Estimate distance based on location zones
2. Determine applicable surcharges based on time and date
3. Calculate base fare + distance-based fare
4. Apply surcharges
5. Generate min/max range (±10% for negotiation)

### 3. Explanation Generator Component

**Responsibility**: Generate step-by-step fare calculation explanation

**Interface**:
```javascript
class ExplanationGenerator {
  constructor(rulesData)
  generateExplanation(fareBreakdown) → {
    steps: Array<{
      step: number,
      description: string,
      amount: number,
      ruleReference: string
    }>,
    summary: string
  }
  formatRuleReference(ruleId) → string
}
```

**Output Format**:
- Step 1: Base fare (₹25) - Reference: "Base Fare Rule"
- Step 2: Distance charge (X km × ₹8/km = ₹Y) - Reference: "Per-Kilometer Rate"
- Step 3: Night surcharge (25% of subtotal) - Reference: "Night Surcharge Rule"
- Final: Total fare range

### 4. Negotiation Advisor Component

**Responsibility**: Provide local negotiation guidance

**Interface**:
```javascript
class NegotiationAdvisor {
  constructor(rulesData)
  getAdvice(fareBreakdown, travelTime) → {
    acceptableRange: { min: number, max: number },
    suggestedStartingPoint: number,
    tips: Array<string>,
    etiquette: Array<string>,
    warnings: Array<string>
  }
}
```

**Output Includes**:
- Acceptable negotiation range (90-110% of fair fare)
- Suggested starting point (95% of fair fare)
- Local etiquette tips
- When NOT to negotiate
- Driver perspective insights

### 5. Rules Engine Component

**Responsibility**: Manage and apply fare rules from product.md

**Interface**:
```javascript
class RulesEngine {
  constructor()
  loadRules(rulesData) → void
  getBaseFare() → number
  getPerKmRate(travelTime) → number
  getNightSurchargePercentage() → number
  getPeakHourSurchargePercentage() → number
  getMonsoonSurchargePercentage() → number
  isPeakHour(date, time) → boolean
  isMonsoonSeason(date) → boolean
  isNightTime(time) → boolean
  getTollCharges(route) → number
}
```

## Data Models

### Fare Breakdown Model
```javascript
{
  baseFare: 25,                    // ₹
  distanceEstimate: 8,             // km
  perKmRate: 8,                    // ₹/km
  subtotal: 89,                    // ₹
  surcharges: {
    nightSurcharge: 0,             // ₹ or %
    peakHourSurcharge: 0,          // ₹ or %
    monsoonSurcharge: 0,           // ₹ or %
    tollCharges: 0                 // ₹
  },
  totalSurchargePercentage: 0,     // %
  minFare: 80,                     // ₹ (90% of calculated)
  maxFare: 98,                     // ₹ (110% of calculated)
  currency: "₹"
}
```

### Rules Data Model
```javascript
{
  baseFare: 25,
  dayRate: 8,
  nightRate: 10,
  nightSurchargePercentage: 25,
  peakHourSurchargePercentage: 10,
  monsoonSurchargePercentage: 5,
  nightStartTime: 23,              // 11 PM
  nightEndTime: 6,                 // 6 AM
  peakHours: {
    morning: { start: 7, end: 10 },
    evening: { start: 17, end: 20 }
  },
  monsoonStartMonth: 6,            // June
  monsoonEndMonth: 9,              // September
  zoneDistances: {
    same: { min: 2, max: 5 },
    adjacent: { min: 5, max: 10 },
    distant: { min: 10, max: 20 },
    veryDistant: { min: 20, max: 30 }
  }
}
```

## Correctness Properties

A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.

### Property 1: Fare Calculation Consistency
*For any* valid pickup location, drop location, and travel time, the calculated fare should always be consistent when the same inputs are provided multiple times.

**Validates: Requirements 2.1, 2.2, 2.3, 2.4**

### Property 2: Surcharge Application Correctness
*For any* journey during night hours (11 PM - 6 AM), the calculated fare should include a 25% night surcharge applied to the base fare plus distance charge.

**Validates: Requirements 2.3, 4.5**

### Property 3: Fare Range Validity
*For any* calculated fair fare, the minimum fare should be exactly 90% of the calculated fare, and the maximum fare should be exactly 110% of the calculated fare.

**Validates: Requirements 3.1, 3.2**

### Property 4: Rule Reference Completeness
*For any* fare calculation, the explanation should include a reference to the specific rule from product.md for each component (base fare, per-km rate, surcharges).

**Validates: Requirements 4.1, 4.2, 4.6**

### Property 5: Negotiation Range Validity
*For any* calculated fare, the suggested negotiation range should fall within the acceptable range of 90-110% of the fair fare.

**Validates: Requirements 5.1, 5.3**

### Property 6: Distance Estimation Bounds
*For any* zone-based distance estimation, the estimated distance should fall within the documented range for that zone (same: 2-5 km, adjacent: 5-10 km, distant: 10-20 km, very distant: 20+ km).

**Validates: Requirements 2.2**

### Property 7: Peak Hour Surcharge Application
*For any* journey during peak hours (7-10 AM or 5-8 PM on weekdays), the calculated fare should include a 10% peak hour surcharge.

**Validates: Requirements 2.3, 4.5**

### Property 8: Monsoon Surcharge Application
*For any* journey during monsoon season (June 15 - September 30), the calculated fare should include a 5% monsoon surcharge.

**Validates: Requirements 2.3, 4.5**

## Error Handling

### Input Validation Errors
- **Empty Pickup Location**: Display error "Please enter pickup location"
- **Empty Drop Location**: Display error "Please enter drop location"
- **Same Pickup and Drop**: Display warning "Pickup and drop locations are the same"
- **Invalid Time Selection**: Display error "Please select day or night travel"

### Calculation Errors
- **Distance Estimation Failure**: Use default distance (5 km) and display warning
- **Invalid Date/Time**: Use current date/time as fallback
- **Surcharge Calculation Failure**: Display warning and exclude surcharge from calculation

### User Feedback
- All errors displayed in red banner at top of results
- All warnings displayed in yellow banner
- Success messages displayed in green banner

## Testing Strategy

### Unit Testing Approach
- Test fare calculation with known inputs and expected outputs
- Test surcharge application for each surcharge type
- Test distance estimation for each zone
- Test rule reference generation
- Test negotiation advice generation

### Property-Based Testing Approach
- Use fast-check library for JavaScript property-based testing
- Minimum 100 iterations per property test
- Generate random valid inputs (locations, times, dates)
- Verify properties hold across all generated inputs
- Tag each test with property number and requirement reference

### Test Coverage
- Fare Calculator: 100% coverage of calculation logic
- Rules Engine: 100% coverage of rule application
- Explanation Generator: 100% coverage of explanation generation
- Negotiation Advisor: 100% coverage of advice generation
- Input Component: Validation logic coverage

### Integration Testing
- End-to-end flow: Input → Calculation → Explanation → Advice
- Verify all components work together correctly
- Test with various location combinations
- Test with different times and dates

## Deployment

### Development Environment
- Local file system with live server
- No build process required
- Direct browser access to HTML file

### Production Environment
- Static file hosting (GitHub Pages, Netlify, Vercel)
- Single HTML file with embedded CSS and JavaScript
- No server-side processing required
- Works offline after initial load

### Browser Compatibility
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Considerations

- **Load Time**: < 1 second (single HTML file)
- **Calculation Time**: < 100ms (in-memory operations)
- **Memory Usage**: < 5MB (all data in-memory)
- **No Network Calls**: All processing client-side

## Security Considerations

- No user data collection or storage
- No external API calls
- No authentication required
- No sensitive data handling
- Safe for offline use
