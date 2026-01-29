document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('estimateForm');
    const steps = document.querySelectorAll('.step-content');
    const progressBar = document.getElementById('progress');
    const progressSteps = document.querySelectorAll('.step');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const mainContent = document.getElementById('mainContent');
    const result = document.getElementById('result');
    const newEstimationBtn = document.getElementById('newEstimation');

    let currentStep = 0;
    const prices = {
        sapin: 50,
        pin: 55,
        chene: 100,
        installation: 70
    };

    function updateProgress() {
        const progress = (currentStep / (steps.length - 1)) * 100;
        progressBar.style.width = `${progress}%`;
        
        progressSteps.forEach((step, idx) => {
            if (idx <= currentStep) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });
    }

    function showStep(step) {
        steps.forEach((s, index) => {
            s.classList.toggle('hidden', index !== step);
        });

        prevBtn.classList.toggle('hidden', step === 0);
        nextBtn.innerHTML = step === steps.length - 1 ? 
            '<span class="calculator-icon">🧮</span> Calculer mon projet' : 
            'Suivant';
        
        updateProgress();
    }

    function showResult() {
        const woodType = document.querySelector('input[name="woodType"]:checked').value;
        const surface = parseFloat(document.getElementById('surface').value);
        const installation = document.querySelector('input[name="installation"]:checked').value === 'true';

        const pricePerSqm = prices[woodType];
        const installationPrice = installation ? prices.installation * surface : 0;

        const lowPrice = ((pricePerSqm - 10) * surface) + installationPrice;
        const avgPrice = (pricePerSqm * surface) + installationPrice;
        const highPrice = ((pricePerSqm + 10) * surface) + installationPrice;

        document.getElementById('result').innerHTML = `
        <h2>📊 Estimation de votre projet de charpente bois</h2>
        <table class="result-table">
            <tr>
                <th>Caractéristique</th>
                <th>Valeur</th>
            </tr>
            <tr>
                <td>Type de bois</td>
                <td>${woodType.charAt(0).toUpperCase() + woodType.slice(1)}</td>
            </tr>
            <tr>
                <td>Surface</td>
                <td>${surface} m²</td>
            </tr>
            <tr>
                <td>Installation</td>
                <td>${installation ? 'Oui' : 'Non'}</td>
            </tr>
        </table>
        <div class="estimates-container">
            <div class="estimate-box">
                <div class="estimate-label">Estimation basse</div>
                <div class="estimate-price">${lowPrice.toLocaleString('fr-FR')}€</div>
            </div>
            <div class="estimate-box highlighted">
                <div class="estimate-label">Estimation moyenne</div>
                <div class="estimate-price">${avgPrice.toLocaleString('fr-FR')}€</div>
            </div>
            <div class="estimate-box">
                <div class="estimate-label">Estimation haute</div>
                <div class="estimate-price">${highPrice.toLocaleString('fr-FR')}€</div>
            </div>
        </div>

        <a href="#" class="devis-button">📋 Obtenez un devis gratuit →</a>

        <div class="note-importante">
            <h3>📝 Note importante :</h3>
            <ul>
                <li>• La forme et la pente du toit peuvent influencer le coût final (toit plat, en pente, en croupe, etc.).</li>
                <li>• Le type de bois choisi (chêne, sapin, pin) et son traitement peuvent faire varier le prix.</li>
                <li>• Les grandes charpentes ou structures complexes nécessitent plus de matériaux et de temps de travail.</li>
                <li>• Les prix des matériaux et de la main-d'œuvre peuvent varier selon la période de l'année.</li>
            </ul>
        </div>

        <div class="info-reduction">
            <span>💡</span>
            <span>Cette estimation inclut déjà une réduction moyenne de 20% d'aides. Nos experts vous accompagnent dans vos démarches !</span>
        </div>

        <button type="button" id="newEstimation" class="mt-4">🔄 Nouvelle estimation</button>
    `;

        document.getElementById('newEstimation').addEventListener('click', resetForm);

        mainContent.classList.add('hidden');
        result.classList.remove('hidden');
    }

    function resetForm() {
        currentStep = 0;
        form.reset();
        showStep(currentStep);
        mainContent.classList.remove('hidden');
        result.classList.add('hidden');
        progressSteps.forEach((step, idx) => {
            if (idx === 0) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });
        progressBar.style.width = '0%';
    }

    prevBtn.addEventListener('click', () => {
        if (currentStep > 0) {
            currentStep--;
            showStep(currentStep);
        }
    });

    nextBtn.addEventListener('click', () => {
        const isLastStep = currentStep === steps.length - 1;

        if (isLastStep) {
            showResult();
        } else {
            currentStep++;
            showStep(currentStep);
        }
    });

    newEstimationBtn.addEventListener('click', resetForm);

    // Initialize wood card selection
    const woodCards = document.querySelectorAll('.wood-card');
    woodCards.forEach(card => {
        card.addEventListener('click', () => {
            woodCards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            card.querySelector('input[type="radio"]').checked = true;
        });
    });

    // Initialize installation card selection
    const installCards = document.querySelectorAll('.install-card');
    installCards.forEach(card => {
        card.addEventListener('click', () => {
            installCards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            card.querySelector('input[type="radio"]').checked = true;
        });
    });

    showStep(currentStep);
});