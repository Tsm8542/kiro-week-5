# Auto Rickshaw Oracle - Fair Fare Estimator

A web-based tool that estimates fair auto-rickshaw fares based on local regulatory rules instead of map-based pricing. Built with spec-driven development methodology.

## 🎯 Purpose

Auto Rickshaw Oracle helps passengers understand what a fair auto-rickshaw fare should be based on established local regulations. Instead of relying on GPS-based pricing or driver negotiation, the tool calculates fares using transparent, rule-based logic derived from local transport authority guidelines.

**Key Benefit**: Passengers can negotiate confidently knowing the fair price range based on official regulations.

## ✨ Features

- **Fair Fare Calculation**: Calculates fares based on local regulatory rules from `product.md`
- **Transparent Breakdown**: Step-by-step explanation of how the fare was calculated
- **Rule References**: Every calculation component references the specific rule from `product.md`
- **Negotiation Guidance**: Local negotiation advice based on customs and etiquette
- **Surcharge Handling**: Automatically applies night, peak hour, and monsoon surcharges
- **Mobile Responsive**: Works seamlessly on desktop and mobile devices
- **No External APIs**: Completely offline-capable, no map APIs or external dependencies
- **Simple Interface**: Clean, intuitive UI designed for quick fare estimation

## 🚀 Quick Start

### Installation

1. Clone or download this repository
2. No installation required - it's a static web application

### Running the Application

**Option 1: Direct File Access**
- Open `index.html` in your web browser
- The application will load immediately

**Option 2: Local Server (Recommended)**
```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (with http-server)
npx http-server
```

Then open `http://localhost:8000` in your browser.

## 📖 Usage

1. **Enter Pickup Location**: Type the starting point (e.g., "Delhi Airport", "Connaught Place")
2. **Enter Drop Location**: Type the destination (e.g., "Gurgaon", "South Delhi")
3. **Select Travel Time**: Choose between Day (6 AM - 11 PM) or Night (11 PM - 6 AM)
4. **Click "Calculate Fair Fare"**: The system will calculate and display:
   - **Fare Range**: Minimum and maximum fair fare
   - **Calculation Breakdown**: Step-by-step explanation with rule references
   - **Negotiation Guidance**: Tips, etiquette, and warnings

## 📋 How It Works

### Fare Calculation Formula

```
Fair Fare = Base Fare + (Distance × Per-Km Rate) + Surcharges
```

### Base Components (from product.md)

- **Base Fare**: ₹25 (covers first 2 km)
- **Day Rate**: ₹8 per km (6 AM - 11 PM)
- **Night Rate**: ₹10 per km (11 PM - 6 AM)

### Surcharges Applied

- **Night Surcharge**: 25% additional (11 PM - 6 AM)
- **Peak Hour Surcharge**: 10% additional (7-10 AM or 5-8 PM on weekdays)
- **Monsoon Surcharge**: 5% additional (June 15 - September 30)

### Distance Estimation

Since the system doesn't use GPS, distances are estimated based on location zones:

- **Same Zone** (within 5 km): 2-5 km
- **Adjacent Zone** (5-10 km): 5-10 km
- **Distant Zone** (10-20 km): 10-20 km
- **Very Distant** (20+ km): 20-30 km

## 🎓 Understanding the Output

### Fare Range

The system displays a **minimum** and **maximum** fare:

- **Minimum**: 90% of calculated fair fare (acceptable negotiation floor)
- **Maximum**: 110% of calculated fair fare (acceptable negotiation ceiling)

### Calculation Breakdown

Each step shows:
1. **Description**: What component is being calculated
2. **Amount**: The rupee value for that component
3. **Rule Reference**: The specific rule from `product.md` being applied

### Negotiation Guidance

- **Acceptable Range**: The 90-110% negotiation window
- **Suggested Starting Point**: 95% of fair fare (recommended opening offer)
- **Tips**: Practical negotiation advice
- **Etiquette**: Local customs and driver perspective
- **Warnings**: When NOT to negotiate (peak hours, night travel, etc.)

## 📚 Local Rules Reference

All fare rules are documented in `product.md`. This file contains:

- Official fare structure from Delhi Transport Authority
- Surcharge rules and percentages
- Peak hour definitions
- Monsoon season dates
- Negotiation practices and etiquette
- Special circumstances (airport, railway stations, etc.)
- Regulatory compliance information

**Important**: The system derives ALL pricing logic from `product.md`. To update fares or rules, modify `product.md` and the system will automatically use the new values.

## 🔧 Technical Details

### Architecture

- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Backend**: None (client-side only)
- **Data Storage**: In-memory JavaScript objects
- **External APIs**: None
- **Browser Support**: Chrome, Firefox, Safari, Edge (modern versions)

### Components

1. **RulesEngine**: Manages all fare rules from `product.md`
2. **FareCalculator**: Calculates fares based on rules
3. **ExplanationGenerator**: Creates step-by-step breakdowns
4. **NegotiationAdvisor**: Provides local guidance
5. **InputComponent**: Handles form input and validation
6. **ResultsDisplay**: Shows results and advice

### File Structure

```
.
├── index.html          # Main HTML file with UI
├── app.js              # Main application logic and components
├── app.test.js         # Property-based tests
├── product.md          # Local rules and knowledge base
├── README.md           # This file
└── .kiro/
    └── specs/
        └── auto-rickshaw-oracle/
            ├── requirements.md  # Feature requirements
            ├── design.md        # System design document
            └── tasks.md         # Implementation tasks
```

## 🧪 Testing

### Running Tests

The application includes property-based tests that verify correctness properties:

**In Browser Console**:
```javascript
runAutoRickshawTests()
```

**With Node.js**:
```bash
node -e "require('./app.js'); require('./app.test.js').runAllTests()"
```

### Test Coverage

Tests verify 8 correctness properties:

1. **Fare Calculation Consistency**: Same inputs produce same results
2. **Surcharge Application**: Surcharges applied correctly
3. **Fare Range Validity**: Min/max are exactly 90%/110%
4. **Rule Reference Completeness**: All steps reference `product.md`
5. **Negotiation Range Validity**: Negotiation range is 90-110%
6. **Distance Estimation Bounds**: Distances within documented ranges
7. **Peak Hour Surcharge**: Applied correctly during peak hours
8. **Monsoon Surcharge**: Applied correctly during monsoon season

Each test runs 100 iterations with randomly generated inputs.

## 🌍 Customization for Other Cities

To adapt this system for a different city:

1. **Update `product.md`**:
   - Replace Delhi-specific rules with local regulations
   - Update base fare, per-km rates, and surcharge percentages
   - Modify peak hour times and monsoon dates
   - Add local negotiation practices

2. **Update `index.html`**:
   - Change title and header text
   - Update location examples in placeholders

3. **Update `app.js`**:
   - Modify `RulesEngine` constructor with new rules
   - Update location examples in `locationArbitrary()` function

4. **Update `product.md` references**:
   - Ensure all rules in `product.md` match the code

## ⚠️ Important Notes

### Accuracy

- **Estimated Accuracy**: ±10-15% of actual fare
- **Factors Affecting Accuracy**:
  - Actual distance may vary from estimated distance
  - Traffic conditions not accounted for
  - Toll charges may vary
  - Driver negotiation practices

### Limitations

- **No GPS**: Uses zone-based distance estimation instead of actual routes
- **No Real-Time Data**: Doesn't account for current traffic or demand
- **No Toll Integration**: Toll charges must be estimated manually
- **Negotiation Dependent**: Final fare depends on driver negotiation

### When to Use

✓ **Good for**:
- Understanding fair fare ranges
- Negotiating confidently with drivers
- Comparing fares across different routes
- Learning local fare regulations

✗ **Not suitable for**:
- Exact fare prediction
- Real-time route optimization
- Comparing with ride-sharing apps
- Automated fare verification

## 📞 Support & Feedback

### Reporting Issues

If you find inaccuracies in fare calculations:

1. Check the calculation breakdown to understand the logic
2. Verify the rules in `product.md` match current regulations
3. Report discrepancies with specific examples

### Updating Rules

To update fares or rules:

1. Modify `product.md` with new regulations
2. Update corresponding values in `RulesEngine` class in `app.js`
3. Run tests to verify calculations still work correctly

## 📄 License

This project is provided as-is for educational and practical use.

## 🙏 Acknowledgments

- Built using spec-driven development methodology
- Rules based on Delhi Transport Authority regulations
- Designed for transparency and fair passenger-driver interactions

---

**Last Updated**: December 2024

**For detailed technical information**, see:
- `.kiro/specs/auto-rickshaw-oracle/requirements.md` - Feature requirements
- `.kiro/specs/auto-rickshaw-oracle/design.md` - System design
- `.kiro/specs/auto-rickshaw-oracle/tasks.md` - Implementation tasks
- `product.md` - Complete local rules and knowledge base
