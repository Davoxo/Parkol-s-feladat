class ParkingCalculator {

    constructor() {
        this.zoneRates = {
            A: 1000,
            B: 800,
            C: 600
        };

        this.vehicleMultipliers = {
            car: 1,
            truck: 1.5,
            van: 1.2
        };

        this.dailyMax = 10000;
        this.discountRate = 0.20;
    }

    calculate(zone, vehicle, hours, minutes, hasPass) {

        if (hours === 0 && minutes === 0) {
            return null;
        }

        let baseRate = this.zoneRates[zone];
        let multiplier = this.vehicleMultipliers[vehicle];

        let total = 0;
        let currentRate = baseRate * multiplier;

        for (let i = 0; i < hours; i++) {
            total += currentRate;
            currentRate *= 1.10;
        }

        if (minutes > 0) {
            total += (currentRate / 60) * minutes;
        }

        if (hasPass) {
            total *= (1 - this.discountRate);
        }

        return Math.round(total);
    }
}

document.addEventListener("DOMContentLoaded", function () {

    const calculator = new ParkingCalculator();
    const form = document.getElementById("parkingForm");
    const resultDiv = document.getElementById("result");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

       
        const now = new Date();
        const currentHour = now.getHours();

        if (currentHour < 8 || currentHour >= 18) {
            resultDiv.innerHTML = `
                <div class="error-box">
                    Jegyvásárlás csak 08:00 és 18:00 között lehetséges.
                </div>
            `;
            return;
        }

        const zone = document.getElementById("zone").value;
        const vehicle = document.getElementById("vehicle").value;
        const hours = parseInt(document.getElementById("hours").value) || 0;
        const minutes = parseInt(document.getElementById("minutes").value) || 0;
        const hasPass = document.getElementById("pass").checked;

        const total = calculator.calculate(zone, vehicle, hours, minutes, hasPass);

        if (total === null) {
            resultDiv.innerHTML = `
                <div class="error-box">
                    Kérlek adj meg érvényes parkolási időt!
                </div>
            `;
            return;
        }

        const vehicleNames = {
            car: "Személyautó",
            truck: "Teherautó",
            van: "Kisbusz"
        };

        resultDiv.innerHTML = `
            <div class="ticket">
                <h2>Parkolójegy</h2>
                <div class="ticket-line"></div>

                <p><strong>Zóna:</strong> ${zone}</p>
                <p><strong>Jármű:</strong> ${vehicleNames[vehicle]}</p>
                <p><strong>Időtartam:</strong> ${hours} óra ${minutes} perc</p>
                <p><strong>Kedvezmény:</strong> ${hasPass ? "20%" : "Nincs"}</p>

                <div class="ticket-line"></div>

                <p class="price">${total} Ft</p>
            </div>
        `;
    });

});
