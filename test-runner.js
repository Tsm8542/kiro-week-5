// ============================================================================
// TEST RUNNER - Node.js compatible test execution
// ============================================================================

// ============================================================================
// RULES ENGINE - Manages all fare rules from product.md
// ============================================================================
class RulesEngine {
    constructor() {
        this.rules = {
            baseFare: 25,
            dayRate: 8,
            nightRate: 10,
            nightSurchargePercentage: 25,
            peakHourSurchargePercentage: 10,
            monsoonSurchargePercentage: 5,
            nightStartTime: 23,
            nightEndTime: 6,
            peakHours: {
                morning: { start: 7, end: 10 },
                evening: { start: 17, end: 20 }
            },
            monsoonStartMonth: 6,
            monsoonEndMonth: 9,
            zoneDistances: {
                same: { min: 2, max: 5 },
                adjacent: { min: 5, max: 10 },
                distant: { min: 10, max: 20 },
                veryDistant: { min: 20, max: 30 }
            },
            currency: '₹'
        };
    }

    getBaseFare() {
        return this.rules.baseFare;
    }

    getPerKmRate(travelTime) {
        return travelTime === 'night' ? this.rules.nightRate : this.rules.dayRate;
    }

    getNightSurchargePercentage() {
        return this.rules.nightSurchargePercentage;
    }

    getPeakHourSurchargePercentage() {
        return this.rules.peakHourSurchargePercentage;
    }

    getMonsoonSurchargePercentage() {
        return this.rules.monsoonSurchargePercentage;
    }

    isNightTime(travelTime) {
        return travelTime === 'night';
    }

    isPeakHour(date, travelTime) {
        if (travelTime === 'night') return false;
        const hour = date.getHours();
        const dayOfWeek = date.getDay();
        const isWeekday = dayOfWeek >= 1 && dayOfWeek <= 5;
        
        if (!isWeekday) return false;
        
        const isMorningPeak = hour >= this.rules.peakHours.morning.start && 
                             hour < this.rules.peakHours.morning.end;
        const isEveningPeak = hour >= this.rules.peakHours.evening.start && 
                             hour < this.rules.peakHours.evening.end;
        
        return isMorningPeak || isEveningPeak;
    }

    isMonsoonSeason(date) {
        const month = date.getMonth() + 1;
        return month >= this.rules.monsoonStartMonth && month <= this.rules.monsoonEndMonth;
    }

    getZoneDistanceRange(zone) {
        return this.rules.zoneDistances[zone] || this.rules.zoneDistances.same;
    }

    getCurrency() {
        return this.rules.currency;
    }
}

// ============================================================================
// FARE CALCULATOR - Calculates fares based on rules
// ============================================================================
class FareCalculator {
    constructor(rulesEngine) {
        this.rulesEngine = rulesEngine;
    }

    estimateDistance(pickup, drop) {
        const pickupHash = this.hashString(pickup.toLowerCase());
        const dropHash = this.hashString(drop.toLowerCase());
        const combined = Math.abs(pickupHash - dropHash);
        
        const zoneSelector = combined % 4;
        let zone;
        
        switch(zoneSelector) {
            case 0: zone = 'same'; break;
            case 1: zone = 'adjacent'; break;
            case 2: zone = 'distant'; break;
            case 3: zone = 'veryDistant'; break;
        }
        
        const range = this.rulesEngine.getZoneDistanceRange(zone);
        const distance = range.min + (combined % (range.max - range.min + 1));
        
        return { distance, zone };
    }

    hashString(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return Math.abs(hash);
    }

    calculateFare(pickup, drop, travelTime, date = new Date()) {
        const { distance, zone } = this.estimateDistance(pickup, drop);
        const baseFare = this.rulesEngine.getBaseFare();
        const perKmRate = this.rulesEngine.getPerKmRate(travelTime);
        
        const distanceCharge = distance * perKmRate;
        let subtotal = baseFare + distanceCharge;
        
        const surcharges = {};
        
        if (this.rulesEngine.isNightTime(travelTime)) {
            surcharges.nightSurcharge = subtotal * (this.rulesEngine.getNightSurchargePercentage() / 100);
        } else {
            surcharges.nightSurcharge = 0;
        }
        
        if (this.rulesEngine.isPeakHour(date, travelTime)) {
            surcharges.peakHourSurcharge = subtotal * (this.rulesEngine.getPeakHourSurchargePercentage() / 100);
        } else {
            surcharges.peakHourSurcharge = 0;
        }
        
        if (this.rulesEngine.isMonsoonSeason(date)) {
            surcharges.monsoonSurcharge = subtotal * (this.rulesEngine.getMonsoonSurchargePercentage() / 100);
        } else {
            surcharges.monsoonSurcharge = 0;
        }
        
        surcharges.tollCharges = 0;
        
        const totalSurchargeAmount = Object.values(surcharges).reduce((a, b) => a + b, 0);
        const totalSurchargePercentage = (totalSurchargeAmount / subtotal) * 100;
        
        const finalFare = subtotal + totalSurchargeAmount;
        const roundedFinalFare = Math.round(finalFare);
        
        // Negotiation range (±10%)
        // Use floor for min (more conservative) and ceil for max (more generous)
        const minFare = Math.floor(roundedFinalFare * 0.9);
        const maxFare = Math.ceil(roundedFinalFare * 1.1);
        
        return {
            baseFare,
            distanceEstimate: distance,
            zone,
            perKmRate,
            distanceCharge: Math.round(distanceCharge),
            subtotal: Math.round(subtotal),
            surcharges: {
                nightSurcharge: Math.round(surcharges.nightSurcharge),
                peakHourSurcharge: Math.round(surcharges.peakHourSurcharge),
                monsoonSurcharge: Math.round(surcharges.monsoonSurcharge),
                tollCharges: Math.round(surcharges.tollCharges)
            },
            totalSurchargeAmount: Math.round(totalSurchargeAmount),
            totalSurchargePercentage: Math.round(totalSurchargePercentage * 10) / 10,
            finalFare: roundedFinalFare,
            minFare,
            maxFare,
            currency: this.rulesEngine.getCurrency(),
            travelTime,
            date
        };
    }
}

// ============================================================================
// EXPLANATION GENERATOR - Creates step-by-step fare breakdown
// ============================================================================
class ExplanationGenerator {
    constructor(rulesEngine) {
        this.rulesEngine = rulesEngine;
    }

    generateExplanation(fareBreakdown) {
        const steps = [];
        
        steps.push({
            step: 1,
            description: `Base fare for journey initiation`,
            amount: fareBreakdown.baseFare,
            ruleReference: 'Base Fare Rule (product.md): ₹25 covers first 2 km'
        });
        
        steps.push({
            step: 2,
            description: `Distance charge (${fareBreakdown.distanceEstimate} km × ₹${fareBreakdown.perKmRate}/km)`,
            amount: fareBreakdown.distanceCharge,
            ruleReference: `Per-Kilometer Rate (product.md): ₹${fareBreakdown.perKmRate}/km for ${fareBreakdown.travelTime} travel`
        });
        
        steps.push({
            step: 3,
            description: `Subtotal (Base + Distance)`,
            amount: fareBreakdown.subtotal,
            ruleReference: 'Standard Fare Calculation (product.md): Base Fare + Distance Charge'
        });
        
        let surchargeStep = 4;
        
        if (fareBreakdown.surcharges.nightSurcharge > 0) {
            steps.push({
                step: surchargeStep,
                description: `Night surcharge (25% of subtotal)`,
                amount: fareBreakdown.surcharges.nightSurcharge,
                ruleReference: 'Night Surcharge Rule (product.md): 25% additional for 11 PM - 6 AM'
            });
            surchargeStep++;
        }
        
        if (fareBreakdown.surcharges.peakHourSurcharge > 0) {
            steps.push({
                step: surchargeStep,
                description: `Peak hour surcharge (10% of subtotal)`,
                amount: fareBreakdown.surcharges.peakHourSurcharge,
                ruleReference: 'Peak Hour Surcharge (product.md): 10% for 7-10 AM or 5-8 PM on weekdays'
            });
            surchargeStep++;
        }
        
        if (fareBreakdown.surcharges.monsoonSurcharge > 0) {
            steps.push({
                step: surchargeStep,
                description: `Monsoon surcharge (5% of subtotal)`,
                amount: fareBreakdown.surcharges.monsoonSurcharge,
                ruleReference: 'Monsoon Surcharge (product.md): 5% for June 15 - September 30'
            });
            surchargeStep++;
        }
        
        steps.push({
            step: surchargeStep,
            description: `Final estimated fair fare`,
            amount: fareBreakdown.finalFare,
            ruleReference: 'Fare Calculation Formula (product.md): Base + Distance + Surcharges'
        });
        
        return {
            steps,
            summary: `Based on ${fareBreakdown.distanceEstimate} km journey during ${fareBreakdown.travelTime} hours with applicable surcharges`
        };
    }
}

// ============================================================================
// NEGOTIATION ADVISOR - Provides local negotiation guidance
// ============================================================================
class NegotiationAdvisor {
    constructor(rulesEngine) {
        this.rulesEngine = rulesEngine;
    }

    getAdvice(fareBreakdown) {
        const fairFare = fareBreakdown.finalFare;
        const minAcceptable = Math.floor(fairFare * 0.9);
        const maxAcceptable = Math.ceil(fairFare * 1.1);
        const suggestedStart = Math.round(fairFare * 0.95);
        
        const tips = [
            'Greet the driver politely before discussing fare',
            'Negotiate BEFORE boarding the vehicle',
            'Offer within 10-15% of the calculated fair fare',
            'Confirm payment method (cash/digital) before journey',
            'Tipping 5-10% for good service is customary'
        ];
        
        const etiquette = [
            'Be respectful and courteous in all interactions',
            'Understand that drivers negotiate to cover fuel and maintenance costs',
            'Offering a fair price encourages better service and safety',
            'During peak hours, expect higher fares - drivers have legitimate concerns',
            'For long journeys, drivers often appreciate the steady income'
        ];
        
        const warnings = [];
        
        if (this.rulesEngine.isNightTime(fareBreakdown.travelTime)) {
            warnings.push('⚠ Night travel (11 PM - 6 AM): Expect higher fares; drivers have safety concerns');
        }
        
        if (fareBreakdown.surcharges.peakHourSurcharge > 0) {
            warnings.push('⚠ Peak hours (7-10 AM or 5-8 PM): NOT a good time to negotiate; accept the fare');
        }
        
        if (fareBreakdown.surcharges.monsoonSurcharge > 0) {
            warnings.push('⚠ Monsoon season: Vehicle availability is low; expect higher fares');
        }
        
        if (fareBreakdown.distanceEstimate > 20) {
            warnings.push('✓ Long-distance journey: Drivers often offer 5-10% discount for longer trips');
        }
        
        return {
            acceptableRange: { min: minAcceptable, max: maxAcceptable },
            suggestedStartingPoint: suggestedStart,
            tips,
            etiquette,
            warnings
        };
    }
}

// ============================================================================
// TEST UTILITIES
// ============================================================================

const locationArbitrary = () => {
    const locations = [
        'Delhi Airport', 'Connaught Place', 'South Delhi', 'Gurgaon',
        'Noida', 'Central Delhi', 'North Delhi', 'East Delhi',
        'Dwarka', 'Rohini', 'Karol Bagh', 'Lajpat Nagar'
    ];
    return locations[Math.floor(Math.random() * locations.length)];
};

const travelTimeArbitrary = () => {
    return Math.random() > 0.5 ? 'day' : 'night';
};

// ============================================================================
// PROPERTY TESTS
// ============================================================================

function testFareCalculationConsistency() {
    const rulesEngine = new RulesEngine();
    const calculator = new FareCalculator(rulesEngine);
    
    for (let i = 0; i < 100; i++) {
        const pickup = locationArbitrary();
        const drop = locationArbitrary();
        const travelTime = travelTimeArbitrary();
        
        const fare1 = calculator.calculateFare(pickup, drop, travelTime);
        const fare2 = calculator.calculateFare(pickup, drop, travelTime);
        
        if (fare1.finalFare !== fare2.finalFare || fare1.minFare !== fare2.minFare || fare1.maxFare !== fare2.maxFare) {
            throw new Error('Fare calculation should be consistent for same inputs');
        }
    }
    
    console.log('✓ Property 1: Fare Calculation Consistency - PASSED (100 iterations)');
}

function testSurchargeApplicationCorrectness() {
    const rulesEngine = new RulesEngine();
    const calculator = new FareCalculator(rulesEngine);
    
    for (let i = 0; i < 100; i++) {
        const pickup = locationArbitrary();
        const drop = locationArbitrary();
        const nightDate = new Date();
        nightDate.setHours(23 + Math.floor(Math.random() * 7));
        
        const fare = calculator.calculateFare(pickup, drop, 'night', nightDate);
        
        if (fare.surcharges.nightSurcharge <= 0) {
            throw new Error('Night surcharge should be applied for night travel');
        }
        
        const expectedSurcharge = Math.round(fare.subtotal * 0.25);
        if (fare.surcharges.nightSurcharge !== expectedSurcharge) {
            throw new Error(`Night surcharge should be 25% of subtotal (expected: ${expectedSurcharge}, got: ${fare.surcharges.nightSurcharge})`);
        }
    }
    
    console.log('✓ Property 2: Surcharge Application Correctness - PASSED (100 iterations)');
}

function testFareRangeValidity() {
    const rulesEngine = new RulesEngine();
    const calculator = new FareCalculator(rulesEngine);
    
    for (let i = 0; i < 100; i++) {
        const pickup = locationArbitrary();
        const drop = locationArbitrary();
        const travelTime = travelTimeArbitrary();
        
        const fare = calculator.calculateFare(pickup, drop, travelTime);
        
        const expectedMin = Math.floor(fare.finalFare * 0.9);
        const expectedMax = Math.ceil(fare.finalFare * 1.1);
        
        if (fare.minFare !== expectedMin) {
            throw new Error(`Min fare should be 90% of final fare (expected: ${expectedMin}, got: ${fare.minFare})`);
        }
        
        if (fare.maxFare !== expectedMax) {
            throw new Error(`Max fare should be 110% of final fare (expected: ${expectedMax}, got: ${fare.maxFare})`);
        }
    }
    
    console.log('✓ Property 3: Fare Range Validity - PASSED (100 iterations)');
}

function testRuleReferenceCompleteness() {
    const rulesEngine = new RulesEngine();
    const calculator = new FareCalculator(rulesEngine);
    const generator = new ExplanationGenerator(rulesEngine);
    
    for (let i = 0; i < 100; i++) {
        const pickup = locationArbitrary();
        const drop = locationArbitrary();
        const travelTime = travelTimeArbitrary();
        
        const fare = calculator.calculateFare(pickup, drop, travelTime);
        const explanation = generator.generateExplanation(fare);
        
        explanation.steps.forEach(step => {
            if (!step.ruleReference || !step.ruleReference.includes('product.md')) {
                throw new Error(`Step ${step.step} should reference product.md`);
            }
        });
        
        const hasBaseFareRef = explanation.steps.some(s => s.ruleReference.includes('Base Fare'));
        if (!hasBaseFareRef) {
            throw new Error('Explanation should reference Base Fare rule');
        }
        
        const hasPerKmRef = explanation.steps.some(s => s.ruleReference.includes('Per-Kilometer'));
        if (!hasPerKmRef) {
            throw new Error('Explanation should reference Per-Kilometer rate');
        }
    }
    
    console.log('✓ Property 4: Rule Reference Completeness - PASSED (100 iterations)');
}

function testNegotiationRangeValidity() {
    const rulesEngine = new RulesEngine();
    const calculator = new FareCalculator(rulesEngine);
    const advisor = new NegotiationAdvisor(rulesEngine);
    
    for (let i = 0; i < 100; i++) {
        const pickup = locationArbitrary();
        const drop = locationArbitrary();
        const travelTime = travelTimeArbitrary();
        
        const fare = calculator.calculateFare(pickup, drop, travelTime);
        const advice = advisor.getAdvice(fare);
        
        const expectedMin = Math.floor(fare.finalFare * 0.9);
        const expectedMax = Math.ceil(fare.finalFare * 1.1);
        
        if (advice.acceptableRange.min !== expectedMin) {
            throw new Error(`Negotiation min should be 90% of fair fare`);
        }
        
        if (advice.acceptableRange.max !== expectedMax) {
            throw new Error(`Negotiation max should be 110% of fair fare`);
        }
        
        if (advice.suggestedStartingPoint < advice.acceptableRange.min || advice.suggestedStartingPoint > advice.acceptableRange.max) {
            throw new Error(`Suggested starting point should be within acceptable range`);
        }
    }
    
    console.log('✓ Property 5: Negotiation Range Validity - PASSED (100 iterations)');
}

function testDistanceEstimationBounds() {
    const rulesEngine = new RulesEngine();
    const calculator = new FareCalculator(rulesEngine);
    
    for (let i = 0; i < 100; i++) {
        const pickup = locationArbitrary();
        const drop = locationArbitrary();
        
        const { distance, zone } = calculator.estimateDistance(pickup, drop);
        const range = rulesEngine.getZoneDistanceRange(zone);
        
        if (distance < range.min || distance > range.max) {
            throw new Error(`Distance ${distance} should be within ${zone} range [${range.min}, ${range.max}]`);
        }
    }
    
    console.log('✓ Property 6: Distance Estimation Bounds - PASSED (100 iterations)');
}

function testPeakHourSurchargeApplication() {
    const rulesEngine = new RulesEngine();
    const calculator = new FareCalculator(rulesEngine);
    
    for (let i = 0; i < 100; i++) {
        const pickup = locationArbitrary();
        const drop = locationArbitrary();
        
        const peakDate = new Date();
        peakDate.setDate(peakDate.getDate() + (1 - peakDate.getDay()));
        peakDate.setHours(7 + Math.floor(Math.random() * 3));
        
        const fare = calculator.calculateFare(pickup, drop, 'day', peakDate);
        
        if (fare.surcharges.peakHourSurcharge <= 0) {
            throw new Error('Peak hour surcharge should be applied during peak hours on weekdays');
        }
        
        const expectedSurcharge = Math.round(fare.subtotal * 0.1);
        if (fare.surcharges.peakHourSurcharge !== expectedSurcharge) {
            throw new Error(`Peak hour surcharge should be 10% of subtotal`);
        }
    }
    
    console.log('✓ Property 7: Peak Hour Surcharge Application - PASSED (100 iterations)');
}

function testMonsoonSurchargeApplication() {
    const rulesEngine = new RulesEngine();
    const calculator = new FareCalculator(rulesEngine);
    
    for (let i = 0; i < 100; i++) {
        const pickup = locationArbitrary();
        const drop = locationArbitrary();
        
        const monsoonDate = new Date();
        monsoonDate.setMonth(5 + Math.floor(Math.random() * 4));
        
        const fare = calculator.calculateFare(pickup, drop, 'day', monsoonDate);
        
        if (fare.surcharges.monsoonSurcharge <= 0) {
            throw new Error('Monsoon surcharge should be applied during monsoon season');
        }
        
        const expectedSurcharge = Math.round(fare.subtotal * 0.05);
        if (fare.surcharges.monsoonSurcharge !== expectedSurcharge) {
            throw new Error(`Monsoon surcharge should be 5% of subtotal`);
        }
    }
    
    console.log('✓ Property 8: Monsoon Surcharge Application - PASSED (100 iterations)');
}

// ============================================================================
// RUN ALL TESTS
// ============================================================================
function runAllTests() {
    console.log('========================================');
    console.log('AUTO RICKSHAW ORACLE - PROPERTY TESTS');
    console.log('========================================\n');
    
    try {
        testFareCalculationConsistency();
        testSurchargeApplicationCorrectness();
        testFareRangeValidity();
        testRuleReferenceCompleteness();
        testNegotiationRangeValidity();
        testDistanceEstimationBounds();
        testPeakHourSurchargeApplication();
        testMonsoonSurchargeApplication();
        
        console.log('\n========================================');
        console.log('ALL TESTS PASSED ✓');
        console.log('========================================');
        return true;
    } catch (error) {
        console.error('\n✗ TEST FAILED:', error.message);
        console.log('========================================');
        return false;
    }
}

// Run tests
runAllTests();
