// App BloodMatch - Funcional
class BloodMatchApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupNavigation();
        this.loadUserData();
        this.setupServiceWorker();
    }

    setupNavigation() {
        // Navegação entre páginas
        window.navigate = (page) => {
            const pages = {
                'doar': 'doacao.html',
                'campanhas': 'campanhas.html', 
                'lily': 'lily.html',
                'locais': 'locais.html'
            };
            
            if(pages[page]) {
                window.location.href = pages[page];
            }
        };

        // Navegação bottom nav
        window.showSection = (section) => {
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            event.target.classList.add('active');
            
            // Aqui você implementa a mudança de seção
            console.log('Mostrando seção:', section);
        };
    }

    loadUserData() {
        // Carrega dados do usuário do localStorage
        const userData = localStorage.getItem('bloodmatch_user') || '{}';
        const user = JSON.parse(userData);
        
        // Atualiza estatísticas se existirem
        if(user.donations) {
            document.querySelector('.stat-card .number').textContent = user.donations;
        }
    }

    setupServiceWorker() {
        if('serviceWorker' in navigator) {
            navigator.serviceWorker.register('sw.js')
                .then(() => console.log('SW registrado'))
                .catch(err => console.log('SW erro:', err));
        }
    }
}

// Inicializa o app quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    new BloodMatchApp();
});

// Funções globais
function showNotification(message) {
    if('Notification' in window && Notification.permission === 'granted') {
        new Notification('BloodMatch', { body: message });
    }
}

// Simula dados de campanhas
const campanhasData = [
    {
        id: 1,
        titulo: "Missão 5.000 Vidas",
        progresso: 65,
        meta: 5000
    }
];