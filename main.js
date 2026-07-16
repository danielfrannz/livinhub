let menu = document.querySelector('.fa-bars');
let navbar = document.querySelector('.navbar');
let explore = document.getElementById('exploreBtn');
let learnMore = document.getElementById('learn-more');
let kgInput = document.getElementById('kg-input');
let currencySelect = document.getElementById('currency-input');
let calculateBtn = document.getElementById('btn-hitung');
let resultDisplay = document.getElementById('calc-output');
let lokasiCards = document.querySelectorAll('.location-card');
let Lokasi = document.getElementById('chosen-address');
let setoran = document.getElementById('btn-submit-setoran');


menu.addEventListener('click',function(){
    menu.classList.toggle('fa-times');
    navbar.classList.toggle('nav-toggle');
});

explore.addEventListener('click', () => {
    window.scrollTo({
        top: 850,
        behavior: "smooth"
    });
});

learnMore.addEventListener('click', () => {
    window.scrollTo({
        top: 850,
        behavior: "smooth"
    });
});

window.addEventListener('scroll', () => {
    menu.classList.remove('fa-times');
    navbar.classList.remove('nav-toggle');
});

document.addEventListener('DOMContentLoaded', () => {
    let chosenAddress = "";

    lokasiCards.forEach((location) => {
        const btnPilih = location.querySelector('.select-loc-btn');
        btnPilih.addEventListener('click', () => {
            lokasiCards.forEach(c => c.classList.remove('active'));
            location.classList.add('active');
            chosenAddress = location.getAttribute('data-address');
            Lokasi.textContent = chosenAddress;
        });
    });

    calculateBtn.addEventListener('click', (event) => {
        event.preventDefault();

        const kg = parseFloat(kgInput.value);
        const currency = currencySelect.value;

        if (isNaN(kg) || kg <= 0) {
            resultDisplay.textContent = 'Tolong masukkan jumlah sampah yang valid dalam kg.';
            return;
        }
        else if (!currency) {
            resultDisplay.textContent = 'Anda belum memilih mata uang.';
            return;
        }
        else {
            let conversionRate;
            switch (currency) {
                case '$':
                    conversionRate = 0.5; 
                    break;
                case '€':
                    conversionRate = 0.45; 
                    break;
                case '¥':
                    conversionRate = 55; 
                    break; 
                case '£':
                    conversionRate = 0.38; 
                    break;
                case 'Rp':
                    conversionRate = 7500; 
                    break;
                default:
                    resultDisplay.textContent = 'Anda belum memilih mata uang.';
                    return;
            }
            const trashAmount = kg * conversionRate;
            resultDisplay.textContent = `Total Pendapatan: ${currency} ${trashAmount.toFixed(2)} `;
        }
    });

    setoran.addEventListener('click', (event) => {
        event.preventDefault();
        if (!chosenAddress) {
            alert('Tolong pilih lokasi terlebih dahulu.');
            return;
        }
        else if (isNaN(parseFloat(kgInput.value)) || parseFloat(kgInput.value) <= 0) {
            alert('Tolong masukkan jumlah sampah yang valid dalam kg.');
            return;
        }
        else if (!currencySelect.value) {
            alert('Tolong pilih mata uang terlebih dahulu.');
            return;
        }
        else {
            alert(`Setoran berhasil! Lokasi: ${chosenAddress}, Jumlah sampah: ${kgInput.value} kg, Mata uang: ${currencySelect.value}`);
        }
    });
});