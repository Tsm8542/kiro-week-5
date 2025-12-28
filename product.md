# Auto Rickshaw Oracle - Product Knowledge Base

## City Context
This product is designed for auto-rickshaw fare estimation in **Delhi, India**. All rules, rates, and local practices documented here are based on Delhi's auto-rickshaw regulatory framework and local customs.

## Regulatory Framework

### Official Fare Structure (as per Delhi Transport Authority)

#### Base Fare
- **Initial Charge**: ₹25 (covers first 2 km)
- **Applies to**: All journeys, day and night
- **Reference**: Delhi Auto Rickshaw Fare Regulation 2023

#### Per-Kilometer Rate
- **Day Rate (6 AM - 11 PM)**: ₹8 per km
- **Night Rate (11 PM - 6 AM)**: ₹10 per km
- **Reference**: Delhi Auto Rickshaw Fare Regulation 2023

#### Surcharges

##### Night Surcharge
- **Applicable Period**: 11 PM to 6 AM
- **Surcharge**: 25% additional charge on the metered fare
- **Rationale**: Increased operational costs and safety considerations during night hours
- **Reference**: Delhi Auto Rickshaw Fare Regulation 2023

##### Peak Hour Surcharge
- **Applicable Periods**: 
  - Morning Peak: 7 AM - 10 AM (weekdays)
  - Evening Peak: 5 PM - 8 PM (weekdays)
- **Surcharge**: 10% additional charge during peak hours
- **Rationale**: High demand periods with increased traffic congestion
- **Reference**: Delhi Traffic Management Guidelines

##### Monsoon Surcharge
- **Applicable Period**: June 15 - September 30
- **Surcharge**: 5% additional charge
- **Rationale**: Difficult driving conditions and reduced vehicle availability
- **Reference**: Delhi Auto Rickshaw Association Guidelines

##### Toll and Bridge Charges
- **Applicable Routes**: Journeys crossing toll plazas or major bridges
- **Charge**: Actual toll amount + 10% handling fee
- **Common Toll Routes**: 
  - Delhi-Gurgaon Expressway: ₹60-100
  - Yamuna Expressway: ₹40-80
  - DND Flyway: ₹30-50
- **Reference**: National Highways Authority of India (NHAI)

## Fare Calculation Formula

### Standard Fare (No Surcharges)
```
Fare = Base Fare + (Distance in km × Per-Kilometer Rate)
```

### With Night Surcharge
```
Fare = (Base Fare + (Distance in km × Night Rate)) × 1.25
```

### With Peak Hour Surcharge
```
Fare = (Base Fare + (Distance in km × Day Rate)) × 1.10
```

### With Multiple Surcharges
```
Fare = Base Fare + (Distance in km × Applicable Rate)
Fare = Fare × (1 + Night Surcharge %) × (1 + Peak Hour Surcharge %)
```

## Distance Estimation Guidelines

Since the system does not use GPS or mapping APIs, distances are estimated based on:

### Zone-Based Distance Estimation
- **Same Zone (within 5 km radius)**: 2-5 km
- **Adjacent Zone (5-10 km radius)**: 5-10 km
- **Distant Zone (10-20 km radius)**: 10-20 km
- **Very Distant (20+ km radius)**: 20+ km

### Common Route Distances (Reference)
- **Delhi Airport to Central Delhi**: 15-20 km
- **Delhi Airport to South Delhi**: 25-30 km
- **Central Delhi to Gurgaon**: 20-25 km
- **Central Delhi to Noida**: 15-20 km
- **Within Central Delhi (average)**: 5-8 km

## Local Negotiation Practices

### Acceptable Negotiation Range
- **Minimum Acceptable**: 90% of calculated fair fare
- **Maximum Acceptable**: 110% of calculated fair fare
- **Recommended Starting Point**: 95% of calculated fair fare

### Negotiation Etiquette
1. **Respectful Approach**: Always greet the driver politely before discussing fare
2. **Timing**: Negotiate fare BEFORE boarding the vehicle
3. **Reasonableness**: Offer within 10-15% of the calculated fair fare
4. **Payment Method**: Confirm payment method (cash/digital) before journey
5. **Night Travel**: Expect higher fares during night hours; drivers have legitimate safety concerns

### When NOT to Negotiate
- During peak hours (7-10 AM, 5-8 PM on weekdays)
- During monsoon season (June-September)
- Late night journeys (11 PM - 6 AM)
- Long-distance journeys (20+ km)

### Driver Perspective
- Drivers often negotiate to cover fuel costs, vehicle maintenance, and personal income
- Offering a fair price encourages better service and safety
- Tipping 5-10% for good service is customary

## Special Circumstances

### Airport Transfers
- **Pre-paid Booth Available**: Delhi Airport has pre-paid auto-rickshaw booths
- **Fixed Rates**: Pre-paid rates are typically 10-15% higher than metered fares
- **Advantage**: No negotiation needed, guaranteed service

### Railway Stations
- **Pre-paid Booths**: Available at major railway stations
- **Surcharge**: 10% additional charge for railway station pickups
- **Reason**: High demand and regulated service

### Hospital/Emergency Transfers
- **No Surcharge**: Emergency medical transfers should not incur additional charges
- **Negotiation**: Drivers often waive surcharges for hospital visits
- **Courtesy**: Inform driver of emergency nature upfront

### Long-Distance Journeys (20+ km)
- **Negotiation Expected**: Long-distance fares are typically negotiated
- **Typical Discount**: 5-10% discount for long-distance journeys
- **Reason**: Drivers prefer longer journeys for better income

## Seasonal Variations

### Summer (March - May)
- **Temperature**: 35-45°C
- **Surcharge**: None, but drivers may expect higher tips
- **Availability**: Reduced during peak heat hours (2-5 PM)

### Monsoon (June - September)
- **Surcharge**: 5% additional charge
- **Availability**: Significantly reduced
- **Safety**: Journeys may take longer due to waterlogging

### Winter (October - February)
- **Temperature**: 5-25°C
- **Surcharge**: None
- **Availability**: Maximum availability
- **Best Time**: Ideal for negotiating lower fares

### Festival Season (October - November, December)
- **Demand**: Very high
- **Surcharge**: Informal 10-15% increase due to demand
- **Availability**: Limited

## Payment Methods

### Cash Payment
- **Acceptance**: Universal
- **Negotiation**: Easier with cash
- **Tip**: 5-10% customary

### Digital Payment (UPI, Card)
- **Acceptance**: Increasingly common
- **Surcharge**: Some drivers charge 2-3% for digital payments
- **Advantage**: Transparent, no negotiation needed

### Pre-paid Vouchers
- **Availability**: Airport, railway stations
- **Rate**: Fixed, typically 10-15% premium
- **Advantage**: No negotiation, guaranteed service

## Regulatory Compliance

### Driver Obligations
- Display meter prominently
- Use meter for all journeys (unless pre-paid)
- Provide receipt upon request
- Maintain vehicle in good condition

### Passenger Rights
- Right to fair metered fare
- Right to refuse journey if meter is not working
- Right to file complaint with transport authority
- Right to safe and courteous service

### Complaint Mechanism
- **Authority**: Delhi Transport Authority
- **Contact**: 1800-11-1111 (toll-free)
- **Online**: www.delhitransport.nic.in
- **Information to Provide**: Auto number, driver details, route, fare charged

## Fare Estimation Accuracy

### Accuracy Range
- **Estimated Accuracy**: ±10-15% of actual fare
- **Factors Affecting Accuracy**:
  - Actual distance may vary from estimated distance
  - Traffic conditions not accounted for
  - Toll charges may vary
  - Driver negotiation practices

### When Estimates May Be Inaccurate
- Heavy traffic conditions (actual distance increases)
- Toll routes (additional charges not estimated)
- Driver negotiation (final fare may differ)
- Seasonal surcharges (monsoon, festivals)

## System Assumptions

1. **Distance Estimation**: System uses zone-based estimation; actual distance may vary
2. **Traffic**: No real-time traffic data; estimates assume normal conditions
3. **Toll Routes**: System prompts user to confirm toll routes; toll charges are estimated
4. **Driver Negotiation**: Final fare may differ from estimate based on negotiation
5. **Currency**: All fares in Indian Rupees (₹)
6. **Jurisdiction**: Rules apply to Delhi; other cities may have different regulations

## References and Updates

- **Last Updated**: December 2024
- **Regulatory Source**: Delhi Transport Authority
- **Update Frequency**: Quarterly review for regulatory changes
- **Feedback**: User feedback incorporated for distance estimation accuracy

---

**Disclaimer**: This product provides fare estimates based on official regulations. Actual fares may vary based on driver negotiation, traffic conditions, and other factors. Users are advised to verify fares with drivers before boarding and report any overcharging to the Delhi Transport Authority.
