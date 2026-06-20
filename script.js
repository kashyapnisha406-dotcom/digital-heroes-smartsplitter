document.addEventListener('DOMContentLoaded', () => {
    const billInput = document.getElementById('bill-amount');
    const tipSlider = document.getElementById('tip-percentage');
    const peopleSlider = document.getElementById('number-of-people');
    
    const tipValLabel = document.getElementById('tip-val');
    const peopleValLabel = document.getElementById('people-val');
    
    const tipPerPersonDisplay = document.getElementById('tip-per-person');
    const totalPerPersonDisplay = document.getElementById('total-per-person');
    const baseShareDisplay = document.getElementById('base-share');
    const grandTotalDisplay = document.getElementById('grand-total');
    
    const tipButtons = document.querySelectorAll('.tip-btn');

    function updateSliderFill(slider) {
        const min = slider.min || 0;
        const max = slider.max || 100;
        const val = slider.value;
        const percentage = ((val - min) / (max - min)) * 100;
        slider.style.background = `linear-gradient(to right, #3d6a4a 0%, #3d6a4a ${percentage}%, #dbdad3 ${percentage}%, #dbdad3 100%)`;
    }

    function calculateSplit() {
        const bill = parseFloat(billInput.value) || 0;
        const tipPercent = parseInt(tipSlider.value);
        const numberOfPeople = parseInt(peopleSlider.value);

        const totalTip = bill * (tipPercent / 100);
        const grandTotal = bill + totalTip;
        
        const baseSharePerPerson = bill / numberOfPeople;
        const tipPerPerson = totalTip / numberOfPeople;
        const totalPerPerson = grandTotal / numberOfPeople;

        animateValue(tipPerPersonDisplay, tipPerPerson);
        animateValue(totalPerPersonDisplay, totalPerPerson);
        
        baseShareDisplay.textContent = `₹${(bill / numberOfPeople).toFixed(2)}`;
        grandTotalDisplay.textContent = `₹${grandTotal.toFixed(2)}`;
    }

    function animateValue(element, endVal) {
        element.textContent = endVal.toFixed(2);
    }

    tipSlider.addEventListener('input', (e) => {
        tipValLabel.textContent = `${e.target.value}%`;
        tipButtons.forEach(btn => btn.classList.remove('active'));
        updateSliderFill(tipSlider);
        calculateSplit();
    });

    peopleSlider.addEventListener('input', (e) => {
        peopleValLabel.textContent = `${e.target.value} ${e.target.value == 1 ? 'Person' : 'People'}`;
        updateSliderFill(peopleSlider);
        calculateSplit();
    });

    billInput.addEventListener('input', calculateSplit);

    tipButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            tipButtons.forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            
            const tipPercent = e.target.getAttribute('data-tip');
            tipSlider.value = tipPercent;
            tipValLabel.textContent = `${tipPercent}%`;
            
            updateSliderFill(tipSlider);
            calculateSplit();
        });
    });

    calculateSplit();
    updateSliderFill(tipSlider);
    updateSliderFill(peopleSlider);
});