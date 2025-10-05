// --- 1. BASE DE DADOS COMPLETA ---
// Esta constante 'database' é uma array (uma lista) de objetos. Cada objeto representa uma linha da sua tabela de dados original.
// É aqui que toda a informação do seu dashboard está armazenada. Se precisar de adicionar ou atualizar dados, é neste local que o deve fazer.
const database = [
    // População
    { ANO: 2010, Localidade: "São João Batista (SC)", Indicador: "População", Subindicador: "N/A", Valor: 26260 },
    { ANO: 2016, Localidade: "São João Batista (SC)", Indicador: "População", Subindicador: "N/A", Valor: 33897 },
    { ANO: 2022, Localidade: "São João Batista (SC)", Indicador: "População", Subindicador: "N/A", Valor: 32687 },
    { ANO: 2025, Localidade: "São João Batista (SC)", Indicador: "População", Subindicador: "N/A", Valor: 35336 },
    { ANO: 2010, Localidade: "Santa Catarina", Indicador: "População", Subindicador: "N/A", Valor: 6248436 },
    { ANO: 2016, Localidade: "Santa Catarina", Indicador: "População", Subindicador: "N/A", Valor: 6910553 },
    { ANO: 2022, Localidade: "Santa Catarina", Indicador: "População", Subindicador: "N/A", Valor: 7610361 },
    { ANO: 2025, Localidade: "Santa Catarina", Indicador: "População", Subindicador: "N/A", Valor: 7892445 },
    { ANO: 2010, Localidade: "Brasil", Indicador: "População", Subindicador: "N/A", Valor: 190755799 },
    { ANO: 2016, Localidade: "Brasil", Indicador: "População", Subindicador: "N/A", Valor: 206081432 },
    { ANO: 2022, Localidade: "Brasil", Indicador: "População", Subindicador: "N/A", Valor: 203080756 },
    { ANO: 2025, Localidade: "Brasil", Indicador: "População", Subindicador: "N/A", Valor: 205399870 },
    // Taxa de Analfabetismo
    { ANO: 2000, Localidade: "São João Batista (SC)", Indicador: "Taxa de Analfabetismo", Subindicador: "N/A", Valor: 6.5 },
    { ANO: 2010, Localidade: "São João Batista (SC)", Indicador: "Taxa de Analfabetismo", Subindicador: "N/A", Valor: 4.1 },
    { ANO: 2022, Localidade: "São João Batista (SC)", Indicador: "Taxa de Analfabetismo", Subindicador: "N/A", Valor: 2.2 },
    { ANO: 2000, Localidade: "Santa Catarina", Indicador: "Taxa de Analfabetismo", Subindicador: "N/A", Valor: 5.7 },
    { ANO: 2010, Localidade: "Santa Catarina", Indicador: "Taxa de Analfabetismo", Subindicador: "N/A", Valor: 4.1 },
    { ANO: 2022, Localidade: "Santa Catarina", Indicador: "Taxa de Analfabetismo", Subindicador: "N/A", Valor: 2.7 },
    { ANO: 2000, Localidade: "Brasil", Indicador: "Taxa de Analfabetismo", Subindicador: "N/A", Valor: 13.6 },
    { ANO: 2010, Localidade: "Brasil", Indicador: "Taxa de Analfabetismo", Subindicador: "N/A", Valor: 9.6 },
    { ANO: 2022, Localidade: "Brasil", Indicador: "Taxa de Analfabetismo", Subindicador: "N/A", Valor: 7.0 },
    // Matrículas
    { ANO: 2017, Localidade: "São João Batista (SC)", Indicador: "Matrículas", Subindicador: "Pré-Escola", Valor: 973 },
    { ANO: 2021, Localidade: "São João Batista (SC)", Indicador: "Matrículas", Subindicador: "Pré-Escola", Valor: 1090 },
    { ANO: 2023, Localidade: "São João Batista (SC)", Indicador: "Matrículas", Subindicador: "Pré-Escola", Valor: 1139 },
    { ANO: 2017, Localidade: "São João Batista (SC)", Indicador: "Matrículas", Subindicador: "Ensino Fundamental", Valor: 5097 },
    { ANO: 2021, Localidade: "São João Batista (SC)", Indicador: "Matrículas", Subindicador: "Ensino Fundamental", Valor: 5617 },
    { ANO: 2023, Localidade: "São João Batista (SC)", Indicador: "Matrículas", Subindicador: "Ensino Fundamental", Valor: 6096 },
    { ANO: 2017, Localidade: "São João Batista (SC)", Indicador: "Matrículas", Subindicador: "Ensino Médio", Valor: 1258 },
    { ANO: 2021, Localidade: "São João Batista (SC)", Indicador: "Matrículas", Subindicador: "Ensino Médio", Valor: 1487 },
    { ANO: 2023, Localidade: "São João Batista (SC)", Indicador: "Matrículas", Subindicador: "Ensino Médio", Valor: 1545 },
    { ANO: 2017, Localidade: "Santa Catarina", Indicador: "Matrículas", Subindicador: "Pré-Escola", Valor: 153298 },
    { ANO: 2021, Localidade: "Santa Catarina", Indicador: "Matrículas", Subindicador: "Pré-Escola", Valor: 157965 },
    { ANO: 2023, Localidade: "Santa Catarina", Indicador: "Matrículas", Subindicador: "Pré-Escola", Valor: 172935 },
    { ANO: 2017, Localidade: "Brasil", Indicador: "Matrículas", Subindicador: "Pré-Escola", Valor: 4965815 },
    { ANO: 2021, Localidade: "Brasil", Indicador: "Matrículas", Subindicador: "Pré-Escola", Valor: 4931427 },
    { ANO: 2023, Localidade: "Brasil", Indicador: "Matrículas", Subindicador: "Pré-Escola", Valor: 5309073 },
    { ANO: 2017, Localidade: "Santa Catarina", Indicador: "Matrículas", Subindicador: "Ensino Fundamental", Valor: 771551 },
    { ANO: 2021, Localidade: "Santa Catarina", Indicador: "Matrículas", Subindicador: "Ensino Fundamental", Valor: 812385 },
    { ANO: 2023, Localidade: "Santa Catarina", Indicador: "Matrículas", Subindicador: "Ensino Fundamental", Valor: 843837 },
    { ANO: 2017, Localidade: "Brasil", Indicador: "Matrículas", Subindicador: "Ensino Fundamental", Valor: 27399702 },
    { ANO: 2021, Localidade: "Brasil", Indicador: "Matrículas", Subindicador: "Ensino Fundamental", Valor: 26574673 },
    { ANO: 2023, Localidade: "Brasil", Indicador: "Matrículas", Subindicador: "Ensino Fundamental", Valor: 26126985 },
    { ANO: 2017, Localidade: "Santa Catarina", Indicador: "Matrículas", Subindicador: "Ensino Médio", Valor: 195962 },
    { ANO: 2021, Localidade: "Santa Catarina", Indicador: "Matrículas", Subindicador: "Ensino Médio", Valor: 213684 },
    { ANO: 2023, Localidade: "Santa Catarina", Indicador: "Matrículas", Subindicador: "Ensino Médio", Valor: 220449 },
    { ANO: 2017, Localidade: "Brasil", Indicador: "Matrículas", Subindicador: "Ensino Médio", Valor: 7910150 },
    { ANO: 2021, Localidade: "Brasil", Indicador: "Matrículas", Subindicador: "Ensino Médio", Valor: 7876815 },
    { ANO: 2023, Localidade: "Brasil", Indicador: "Matrículas", Subindicador: "Ensino Médio", Valor: 7570651 },
    // Natalidade / Nascidos Vivos
    { ANO: 2017, Localidade: "São João Batista (SC)", Indicador: "Natalidade", Subindicador: "Nascidos Vivos", Valor: 447 },
    { ANO: 2019, Localidade: "São João Batista (SC)", Indicador: "Natalidade", Subindicador: "Nascidos Vivos", Valor: 463 },
    { ANO: 2021, Localidade: "São João Batista (SC)", Indicador: "Natalidade", Subindicador: "Nascidos Vivos", Valor: 474 },
    { ANO: 2023, Localidade: "São João Batista (SC)", Indicador: "Natalidade", Subindicador: "Nascidos Vivos", Valor: 460 },
    { ANO: 2017, Localidade: "Santa Catarina", Indicador: "Saúde e Demografia", Subindicador: "Nascidos Vivos", Valor: 98246 },
    { ANO: 2019, Localidade: "Santa Catarina", Indicador: "Saúde e Demografia", Subindicador: "Nascidos Vivos", Valor: 98409 },
    { ANO: 2021, Localidade: "Santa Catarina", Indicador: "Saúde e Demografia", Subindicador: "Nascidos Vivos", Valor: 97425 },
    { ANO: 2017, Localidade: "Brasil", Indicador: "Saúde e Demografia", Subindicador: "Nascidos Vivos", Valor: 2875568 },
    { ANO: 2019, Localidade: "Brasil", Indicador: "Saúde e Demografia", Subindicador: "Nascidos Vivos", Valor: 2784778 },
    { ANO: 2021, Localidade: "Brasil", Indicador: "Saúde e Demografia", Subindicador: "Nascidos Vivos", Valor: 2633911 },
    // Saneamento
    { ANO: 2000, Localidade: "São João Batista (SC)", Indicador: "Saneamento", Subindicador: "Acesso à Água", Valor: 84.1 },
    { ANO: 2010, Localidade: "São João Batista (SC)", Indicador: "Saneamento", Subindicador: "Acesso à Água", Valor: 92.9 },
    { ANO: 2022, Localidade: "São João Batista (SC)", Indicador: "Saneamento", Subindicador: "Acesso à Água", Valor: 97.9 },
    { ANO: 2000, Localidade: "São João Batista (SC)", Indicador: "Saneamento", Subindicador: "Esgoto Adequado", Valor: 70.5 },
    { ANO: 2010, Localidade: "São João Batista (SC)", Indicador: "Saneamento", Subindicador: "Esgoto Adequado", Valor: 82.3 },
    { ANO: 2022, Localidade: "São João Batista (SC)", Indicador: "Saneamento", Subindicador: "Esgoto Adequado", Valor: 86.4 },
    { ANO: 2010, Localidade: "São João Batista (SC)", Indicador: "Saneamento", Subindicador: "Coleta de Lixo", Valor: 88.4 },
    { ANO: 2022, Localidade: "São João Batista (SC)", Indicador: "Saneamento", Subindicador: "Coleta de Lixo", Valor: 90.8 },
    { ANO: 2000, Localidade: "São João Batista (SC)", Indicador: "Saneamento", Subindicador: "Energia Elétrica", Valor: 99.2 },
    { ANO: 2010, Localidade: "São João Batista (SC)", Indicador: "Saneamento", Subindicador: "Energia Elétrica", Valor: 99.8 },
    { ANO: 2022, Localidade: "São João Batista (SC)", Indicador: "Saneamento", Subindicador: "Energia Elétrica", Valor: 99.8 },
    { ANO: 2000, Localidade: "Santa Catarina", Indicador: "Saneamento e Infraestrutura", Subindicador: "Acesso à Água (Rede Geral)", Valor: 82.9 },
    { ANO: 2010, Localidade: "Santa Catarina", Indicador: "Saneamento e Infraestrutura", Subindicador: "Acesso à Água (Rede Geral)", Valor: 86.9 },
    { ANO: 2022, Localidade: "Santa Catarina", Indicador: "Saneamento e Infraestrutura", Subindicador: "Acesso à Água (Rede Geral)", Valor: 91.2 },
    { ANO: 2000, Localidade: "Brasil", Indicador: "Saneamento e Infraestrutura", Subindicador: "Acesso à Água (Rede Geral)", Valor: 78.5 },
    { ANO: 2010, Localidade: "Brasil", Indicador: "Saneamento e Infraestrutura", Subindicador: "Acesso à Água (Rede Geral)", Valor: 84.7 },
    { ANO: 2022, Localidade: "Brasil", Indicador: "Saneamento e Infraestrutura", Subindicador: "Acesso à Água (Rede Geral)", Valor: 85.7 },
    { ANO: 2000, Localidade: "Santa Catarina", Indicador: "Saneamento e Infraestrutura", Subindicador: "Esgoto Adequado", Valor: 71.9 },
    { ANO: 2010, Localidade: "Santa Catarina", Indicador: "Saneamento e Infraestrutura", Subindicador: "Esgoto Adequado", Valor: 82.6 },
    { ANO: 2022, Localidade: "Santa Catarina", Indicador: "Saneamento e Infraestrutura", Subindicador: "Esgoto Adequado", Valor: 83.0 },
    { ANO: 2000, Localidade: "Brasil", Indicador: "Saneamento e Infraestrutura", Subindicador: "Esgoto Adequado", Valor: 64.1 },
    { ANO: 2010, Localidade: "Brasil", Indicador: "Saneamento e Infraestrutura", Subindicador: "Esgoto Adequado", Valor: 72.5 },
    { ANO: 2022, Localidade: "Brasil", Indicador: "Saneamento e Infraestrutura", Subindicador: "Esgoto Adequado", Valor: 75.7 },
    { ANO: 2010, Localidade: "Santa Catarina", Indicador: "Saneamento e Infraestrutura", Subindicador: "Coleta de Lixo", Valor: 97.4 },
    { ANO: 2022, Localidade: "Santa Catarina", Indicador: "Saneamento e Infraestrutura", Subindicador: "Coleta de Lixo", Valor: 98.3 },
    { ANO: 2010, Localidade: "Brasil", Indicador: "Saneamento e Infraestrutura", Subindicador: "Coleta de Lixo", Valor: 88.4 },
    { ANO: 2022, Localidade: "Brasil", Indicador: "Saneamento e Infraestrutura", Subindicador: "Coleta de Lixo", Valor: 90.9 },
    { ANO: 2000, Localidade: "Santa Catarina", Indicador: "Saneamento e Infraestrutura", Subindicador: "Acesso à Energia Elétrica", Valor: 98.8 },
    { ANO: 2010, Localidade: "Santa Catarina", Indicador: "Saneamento e Infraestrutura", Subindicador: "Acesso à Energia Elétrica", Valor: 99.7 },
    { ANO: 2022, Localidade: "Santa Catarina", Indicador: "Saneamento e Infraestrutura", Subindicador: "Acesso à Energia Elétrica", Valor: 99.8 },
    { ANO: 2000, Localidade: "Brasil", Indicador: "Saneamento e Infraestrutura", Subindicador: "Acesso à Energia Elétrica", Valor: 95.8 },
    { ANO: 2010, Localidade: "Brasil", Indicador: "Saneamento e Infraestrutura", Subindicador: "Acesso à Energia Elétrica", Valor: 98.9 },
    { ANO: 2022, Localidade: "Brasil", Indicador: "Saneamento e Infraestrutura", Subindicador: "Acesso à Energia Elétrica", Valor: 99.8 }
];


// --- 2. CONFIGURAÇÕES GLOBAIS ---
// Este objeto 'locations' serve como um "dicionário" para evitar escrever os nomes completos das localidades várias vezes no código.
// Facilita a manutenção: se um nome mudar, só precisa de o alterar aqui.
const locations = {
    sjb: "São João Batista (SC)",
    sc: "Santa Catarina",
    br: "Brasil"
};

// --- 3. FUNÇÃO DE BUSCA DE DADOS ---
// Esta é uma função genérica e reutilizável para procurar um valor específico na nossa base de dados.
// Parâmetros:
// - year: O ano que queremos procurar (ex: 2022)
// - location: A localidade (ex: "São João Batista (SC)")
// - indicators: O nome do indicador principal (ex: "População") ou uma lista de nomes (ex: ["Saneamento", "Saneamento e Infraestrutura"])
// - subindicator: O subindicador (ex: "Pré-Escola"). O valor padrão é "N/A" se não for especificado.
function getValue(year, location, indicators, subindicator = "N/A") {
    // Garante que 'indicators' seja sempre uma lista (array), mesmo que só tenha um item.
    const indicatorList = Array.isArray(indicators) ? indicators : [indicators];
    
    // O método '.find()' procura na 'database' o primeiro objeto que satisfaz todas as condições.
    const entry = database.find(item =>
        item.ANO === year &&
        item.Localidade === location &&
        indicatorList.includes(item.Indicador) && // Verifica se o indicador do item está na lista de indicadores que procuramos.
        item.Subindicador === subindicator
    );
    // Se encontrar um registo ('entry'), formata o valor com separadores de milhar (ex: 1.234.567) e devolve-o.
    // Se não encontrar, devolve '--' para mostrar no ecrã.
    return entry ? entry.Valor.toLocaleString('pt-BR') : '--';
}

// --- 4. FUNÇÃO PARA CRIAR OS CARDS ---
// Esta função é o "motor" do nosso dashboard. Ela cria a interatividade para cada card de forma independente.
// Parâmetros:
// - config: Um objeto de configuração que diz à função qual card deve criar (ex: { slicerId: 'slicer-populacao', ... })
function setupCard(config) {
    // Encontra o elemento HTML onde os botões de ano devem ser colocados. Se não encontrar, a função para.
    const slicerContainer = document.getElementById(config.slicerId);
    if (!slicerContainer) return;

    // Garante que a lista de indicadores da configuração seja sempre uma array.
    const indicatorList = Array.isArray(config.indicators) ? config.indicators : [config.indicators];

    // Filtra a base de dados para encontrar APENAS os anos que existem para os indicadores deste card específico.
    // 'new Set()' remove anos duplicados, e '.sort()' ordena os anos do mais antigo para o mais recente.
    const years = [...new Set(database
        .filter(item => indicatorList.includes(item.Indicador))
        .map(item => item.ANO)
    )].sort((a, b) => a - b);

    // Esta função interna 'update' é responsável por atualizar os dados visíveis no card.
    const update = (year) => {
        // Percorre todos os botões de ano deste card.
        slicerContainer.querySelectorAll('button').forEach(btn => {
            // Adiciona a classe 'active' ao botão clicado e remove-a dos outros.
            btn.classList.toggle('active', parseInt(btn.dataset.year) === year);
        });
        // Executa a função específica de atualização de dados para este card (que foi passada na configuração).
        config.updateFunction(year);
    };

    // Cria os botões de ano dinamicamente.
    years.forEach(year => {
        const button = document.createElement('button'); // Cria um elemento <button>
        button.innerText = year; // Define o texto do botão (ex: "2022")
        button.dataset.year = year; // Armazena o ano no próprio botão para referência futura
        button.addEventListener('click', () => update(year)); // Adiciona um evento de clique que chama a função 'update'
        slicerContainer.appendChild(button); // Adiciona o botão criado à página
    });

    // Quando a página carrega, inicia o card mostrando os dados do ano mais recente.
    if (years.length > 0) {
        update(years[years.length - 1]);
    }
}

// --- 5. INICIALIZAÇÃO DO DASHBOARD ---
// 'DOMContentLoaded' é um evento que espera que toda a estrutura HTML da página seja carregada antes de executar o código JavaScript.
// Isto garante que todos os elementos (como 'slicer-populacao') já existem quando o script tenta encontrá-los.
document.addEventListener('DOMContentLoaded', () => {

    // Chama a função 'setupCard' para cada card que temos no HTML, passando uma configuração específica para cada um.
    
    // Configuração para o card de População
    setupCard({
        slicerId: 'slicer-populacao', // ID do container dos botões de ano
        indicators: ['População'],    // Indicador a procurar na base de dados
        updateFunction: (year) => {   // Função que será executada quando um ano for selecionado
            document.getElementById('pop-sjb').innerText = getValue(year, locations.sjb, 'População');
            document.getElementById('pop-sc').innerText = getValue(year, locations.sc, 'População');
            document.getElementById('pop-br').innerText = getValue(year, locations.br, 'População');
        }
    });

    // Configuração para o card de Saneamento
    setupCard({
        slicerId: 'slicer-saneamento',
        indicators: ['Saneamento', 'Saneamento e Infraestrutura'], // Procuramos por ambos, pois os nomes variam na base de dados
        updateFunction: (year) => {
            const saneamentoIndicators = ['Saneamento', 'Saneamento e Infraestrutura'];
            // Atualiza cada linha de dados (água, esgoto, etc.)
            document.getElementById('agua-sjb').innerText = getValue(year, locations.sjb, saneamentoIndicators, 'Acesso à Água');
            document.getElementById('agua-sc').innerText = getValue(year, locations.sc, saneamentoIndicators, 'Acesso à Água (Rede Geral)');
            document.getElementById('agua-br').innerText = getValue(year, locations.br, saneamentoIndicators, 'Acesso à Água (Rede Geral)');
            
            document.getElementById('esgoto-sjb').innerText = getValue(year, locations.sjb, saneamentoIndicators, 'Esgoto Adequado');
            document.getElementById('esgoto-sc').innerText = getValue(year, locations.sc, saneamentoIndicators, 'Esgoto Adequado');
            document.getElementById('esgoto-br').innerText = getValue(year, locations.br, saneamentoIndicators, 'Esgoto Adequado');

            document.getElementById('lixo-sjb').innerText = getValue(year, locations.sjb, saneamentoIndicators, 'Coleta de Lixo');
            document.getElementById('lixo-sc').innerText = getValue(year, locations.sc, saneamentoIndicators, 'Coleta de Lixo');
            document.getElementById('lixo-br').innerText = getValue(year, locations.br, saneamentoIndicators, 'Coleta de Lixo');

            document.getElementById('energia-sjb').innerText = getValue(year, locations.sjb, saneamentoIndicators, 'Energia Elétrica');
            document.getElementById('energia-sc').innerText = getValue(year, locations.sc, saneamentoIndicators, 'Acesso à Energia Elétrica');
            document.getElementById('energia-br').innerText = getValue(year, locations.br, saneamentoIndicators, 'Acesso à Energia Elétrica');
        }
    });
    
    // Configuração para o card de Taxa de Analfabetismo
    setupCard({
        slicerId: 'slicer-analf',
        indicators: ['Taxa de Analfabetismo'],
        updateFunction: (year) => {
            document.getElementById('analf-sjb').innerText = getValue(year, locations.sjb, 'Taxa de Analfabetismo');
            document.getElementById('analf-sc').innerText = getValue(year, locations.sc, 'Taxa de Analfabetismo');
            document.getElementById('analf-br').innerText = getValue(year, locations.br, 'Taxa de Analfabetismo');
        }
    });

    // Configuração para o card de Nascidos Vivos
    setupCard({
        slicerId: 'slicer-nascidos',
        indicators: ['Natalidade', 'Saúde e Demografia'],
        updateFunction: (year) => {
            const nascIndicadores = ['Natalidade', 'Saúde e Demografia'];
            document.getElementById('nasc-sjb').innerText = getValue(year, locations.sjb, nascIndicadores, 'Nascidos Vivos');
            document.getElementById('nasc-sc').innerText = getValue(year, locations.sc, nascIndicadores, 'Nascidos Vivos');
            document.getElementById('nasc-br').innerText = getValue(year, locations.br, nascIndicadores, 'Nascidos Vivos');
        }
    });

    // Configuração para o card de Matrículas
    setupCard({
        slicerId: 'slicer-matriculas',
        indicators: ['Matrículas'],
        updateFunction: (year) => {
            document.getElementById('mat-pre-sjb').innerText = getValue(year, locations.sjb, 'Matrículas', 'Pré-Escola');
            document.getElementById('mat-pre-sc').innerText = getValue(year, locations.sc, 'Matrículas', 'Pré-Escola');
            document.getElementById('mat-pre-br').innerText = getValue(year, locations.br, 'Matrículas', 'Pré-Escola');
            
            document.getElementById('mat-fund-sjb').innerText = getValue(year, locations.sjb, 'Matrículas', 'Ensino Fundamental');
            document.getElementById('mat-fund-sc').innerText = getValue(year, locations.sc, 'Matrículas', 'Ensino Fundamental');
            document.getElementById('mat-fund-br').innerText = getValue(year, locations.br, 'Matrículas', 'Ensino Fundamental');

            document.getElementById('mat-medio-sjb').innerText = getValue(year, locations.sjb, 'Matrículas', 'Ensino Médio');
            document.getElementById('mat-medio-sc').innerText = getValue(year, locations.sc, 'Matrículas', 'Ensino Médio');
            document.getElementById('mat-medio-br').innerText = getValue(year, locations.br, 'Matrículas', 'Ensino Médio');
        }
    });

});

