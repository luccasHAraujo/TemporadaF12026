/* ==========================================================================
   INTERAÇÕES VIA JAVASCRIPT PURO (REQUISITO DA ATIVIDADE PRÁTICA)
   ========================================================================== */

// Aguarda o carregamento seguro do DOM para iniciar os scripts
document.addEventListener('DOMContentLoaded', () => {
    
    // ----------------------------------------------------------------------
    // FUNCIONALIDADE 1: ALTERNADOR DINÂMICO DE TEMA (CLARO / ESCURO)
    // ----------------------------------------------------------------------
    const themeBtn = document.getElementById('themeBtn');
    const htmlElement = document.documentElement;

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            // Captura o estado atual do atributo "data-theme" do elemento HTML principal
            const currentTheme = htmlElement.getAttribute('data-theme');
            
            // Realiza a alternância alterando o atributo para ativar as variáveis do CSS
            if (currentTheme === 'dark') {
                htmlElement.setAttribute('data-theme', 'light');
            } else {
                htmlElement.setAttribute('data-theme', 'dark');
            }
        });
    }

    // ----------------------------------------------------------------------
    // FUNCIONALIDADE 2: FILTRO DE BUSCA EM TEMPO REAL (TABELA DE PILOTOS)
    // ----------------------------------------------------------------------
    const searchInput = document.getElementById('searchDriver');
    const tableRows = document.querySelectorAll('#driversTable tbody tr');

    if (searchInput) {
        searchInput.addEventListener('input', (event) => {
            // Normaliza o termo de busca convertendo tudo para letras minúsculas
            const searchTerm = event.target.value.toLowerCase();

            tableRows.forEach(row => {
                // Captura todo o conteúdo textual da linha atual (Nome + Equipe)
                const rowText = row.textContent.toLowerCase();
                
                // Estrutura condicional para validar a existência da pesquisa
                if (rowText.includes(searchTerm)) {
                    row.style.display = ''; // Exibe a linha normalmente se houver correspondência
                } else {
                    row.style.display = 'none'; // Oculta a linha caso não corresponda
                }
            });
        });
    }
});