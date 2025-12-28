// ============================================================================
// AUTO RICKSHAW ORACLE - Fair Fare Estimator
// ============================================================================
// This application calculates fair auto-rickshaw fares based on local rules
// from product.md instead of map-based pricing.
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
        // Zone-based distance estimation
        // In a real system, this would use location data
        // For now, we use a simple hash-based approach
        
        const pickupHash = this.hashString(pickup.toLowerCase());
        const dropHash = this.hashString(drop.toLowerCase());
        const combined = Math.abs(pickupHash - dropHash);
        
        // Determine zone based on combined hash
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
        
        // Calculate base + distance
        const distanceCharge = distance * perKmRate;
        let subtotal = baseFare + distanceCharge;
        
        // Calculate surcharges
        const surcharges = {};
        
        // Night surcharge
        if (this.rulesEngine.isNightTime(travelTime)) {
            surcharges.nightSurcharge = subtotal * (this.rulesEngine.getNightSurchargePercentage() / 100);
        } else {
            surcharges.nightSurcharge = 0;
        }
        
        // Peak hour surcharge
        if (this.rulesEngine.isPeakHour(date, travelTime)) {
            surcharges.peakHourSurcharge = subtotal * (this.rulesEngine.getPeakHourSurchargePercentage() / 100);
        } else {
            surcharges.peakHourSurcharge = 0;
        }
        
        // Monsoon surcharge
        if (this.rulesEngine.isMonsoonSeason(date)) {
            surcharges.monsoonSurcharge = subtotal * (this.rulesEngine.getMonsoonSurchargePercentage() / 100);
        } else {
            surcharges.monsoonSurcharge = 0;
        }
        
        surcharges.tollCharges = 0;
        
        // Calculate total surcharge percentage
        const totalSurchargeAmount = Object.values(surcharges).reduce((a, b) => a + b, 0);
        const totalSurchargePercentage = (totalSurchargeAmount / subtotal) * 100;
        
        // Final fare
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
        
        // Step 1: Base fare
        steps.push({
            step: 1,
            description: `Base fare for journey initiation`,
            amount: fareBreakdown.baseFare,
            ruleReference: 'Base Fare Rule (product.md): ₹25 covers first 2 km'
        });
        
        // Step 2: Distance charge
        steps.push({
            step: 2,
            description: `Distance charge (${fareBreakdown.distanceEstimate} km × ₹${fareBreakdown.perKmRate}/km)`,
            amount: fareBreakdown.distanceCharge,
            ruleReference: `Per-Kilometer Rate (product.md): ₹${fareBreakdown.perKmRate}/km for ${fareBreakdown.travelTime} travel`
        });
        
        // Step 3: Subtotal
        steps.push({
            step: 3,
            description: `Subtotal (Base + Distance)`,
            amount: fareBreakdown.subtotal,
            ruleReference: 'Standard Fare Calculation (product.md): Base Fare + Distance Charge'
        });
        
        // Step 4: Surcharges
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
        
        // Final fare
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
// INPUT COMPONENT - Handles form input and validation
// ============================================================================
class InputComponent {
    constructor(formId) {
        this.form = document.getElementById(formId);
        this.pickupInput = document.getElementById('pickupLocation');
        this.dropInput = document.getElementById('dropLocation');
        this.travelTimeRadios = document.getElementsByName('travelTime');
    }

    getPickupLocation() {
        return this.pickupInput.value.trim();
    }

    getDropLocation() {
        return this.dropInput.value.trim();
    }

    getTravelTime() {
        for (let radio of this.travelTimeRadios) {
            if (radio.checked) {
                return radio.value;
            }
        }
        return 'day';
    }

    isFormValid() {
        const pickup = this.getPickupLocation();
        const drop = this.getDropLocation();
        
        if (!pickup) {
            this.showError('Please enter pickup location');
            return false;
        }
        
        if (!drop) {
            this.showError('Please enter drop location');
            return false;
        }
        
        if (pickup.toLowerCase() === drop.toLowerCase()) {
            this.showWarning('Pickup and drop locations are the same');
            return false;
        }
        
        return true;
    }

    showError(message) {
        this.showMessage(message, 'error');
    }

    showWarning(message) {
        this.showMessage(message, 'warning');
    }

    showSuccess(message) {
        this.showMessage(message, 'success');
    }

    showMessage(message, type) {
        const container = document.getElementById('messageContainer');
        container.innerHTML = `<div class="message ${type}">${message}</div>`;
    }

    clearMessages() {
        document.getElementById('messageContainer').innerHTML = '';
    }

    clearForm() {
        this.form.reset();
    }

    onSubmit(callback) {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.clearMessages();
            if (this.isFormValid()) {
                callback({
                    pickup: this.getPickupLocation(),
                    drop: this.getDropLocation(),
                    travelTime: this.getTravelTime()
                });
            }
        });
    }
}

// ============================================================================
// RESULTS DISPLAY COMPONENT - Shows fare results and advice
// ============================================================================
class ResultsDisplay {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
    }

    display(fareBreakdown, explanation, advice) {
        // Display fare range
        document.getElementById('minFare').textContent = `${fareBreakdown.currency}${fareBreakdown.minFare}`;
        document.getElementById('maxFare').textContent = `${fareBreakdown.currency}${fareBreakdown.maxFare}`;
        
        // Display explanation steps
        const stepsHtml = explanation.steps.map(step => `
            <div class="step">
                <span class="step-number">${step.step}</span>
                <div class="step-content">
                    <div class="step-description">${step.description}</div>
                    <div class="step-amount">${fareBreakdown.currency}${step.amount}</div>
                    <div class="step-reference">${step.ruleReference}</div>
                </div>
            </div>
        `).join('');
        
        document.getElementById('explanationSteps').innerHTML = stepsHtml;
        
        // Display advice
        const adviceHtml = `
            <div class="advice-section">
                <div class="advice-title">Acceptable Negotiation Range</div>
                <div style="font-size: 14px; color: #333; margin-bottom: 8px;">
                    <strong>${fareBreakdown.currency}${advice.acceptableRange.min}</strong> to <strong>${fareBreakdown.currency}${advice.acceptableRange.max}</strong>
                </div>
                <div style="font-size: 13px; color: #666;">
                    Suggested starting point: <strong>${fareBreakdown.currency}${advice.suggestedStartingPoint}</strong>
                </div>
            </div>
            
            <div class="advice-section">
                <div class="advice-title">Negotiation Tips</div>
                <ul class="advice-list">
                    ${advice.tips.map(tip => `<li>${tip}</li>`).join('')}
                </ul>
            </div>
            
            <div class="advice-section">
                <div class="advice-title">Local Etiquette</div>
                <ul class="advice-list">
                    ${advice.etiquette.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
            
            ${advice.warnings.length > 0 ? `
            <div class="advice-section">
                <div class="advice-title">Important Notes</div>
                <ul class="advice-list warning-list">
                    ${advice.warnings.map(warning => `<li>${warning}</li>`).join('')}
                </ul>
            </div>
            ` : ''}
        `;
        
        document.getElementById('adviceContent').innerHTML = adviceHtml;
        
        // Show results container
        this.container.classList.add('show');
    }

    hide() {
        this.container.classList.remove('show');
    }
}

// ============================================================================
// MAIN APPLICATION - Orchestrates all components
// ============================================================================
class AutoRickshawOracle {
    constructor() {
        this.rulesEngine = new RulesEngine();
        this.fareCalculator = new FareCalculator(this.rulesEngine);
        this.explanationGenerator = new ExplanationGenerator(this.rulesEngine);
        this.negotiationAdvisor = new NegotiationAdvisor(this.rulesEngine);
        this.inputComponent = new InputComponent('fareForm');
        this.resultsDisplay = new ResultsDisplay('resultsContainer');
        
        this.init();
    }

    init() {
        this.inputComponent.onSubmit((input) => {
            this.handleFareCalculation(input);
        });
    }

    handleFareCalculation(input) {
        try {
            // Calculate fare
            const fareBreakdown = this.fareCalculator.calculateFare(
                input.pickup,
                input.drop,
                input.travelTime
            );
            
            // Generate explanation
            const explanation = this.explanationGenerator.generateExplanation(fareBreakdown);
            
            // Generate advice
            const advice = this.negotiationAdvisor.getAdvice(fareBreakdown);
            
            // Display results
            this.resultsDisplay.display(fareBreakdown, explanation, advice);
            
        } catch (error) {
            this.inputComponent.showError('An error occurred while calculating fare. Please try again.');
            console.error('Fare calculation error:', error);
        }
    }
}

// ============================================================================
// INITIALIZE APPLICATION ON PAGE LOAD
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
    new AutoRickshawOracle();
});
