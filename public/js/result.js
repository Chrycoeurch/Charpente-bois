document.addEventListener('DOMContentLoaded', () => {
    const calculationData = JSON.parse(sessionStorage.getItem('calculationData'));
    
    if (calculationData) {
        document.getElementById('woodType').textContent = 
            calculationData.woodType.charAt(0).toUpperCase() + calculationData.woodType.slice(1);
        document.getElementById('surface').textContent = calculationData.surface;
        document.getElementById('installation').textContent = calculationData.installation ? 'Oui' : 'Non';
        document.getElementById('totalPrice').textContent = 
            `${calculationData.total.toLocaleString('fr-FR')}€`;
    }
});