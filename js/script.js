const dadosTratamentos = {
    implantes: {
        after: "url('img/antes_implan.png')",
        before: "url('img/depois_implan.png')",
    },
    clareamento: {
        after: "url('img/antes_clarea.png')",
        before: "url('img/depois_clarea.png')",
    }
};

const sorrisoAfter = document.getElementById('sorrisoAfter');
const sorrisoBefore = document.getElementById('sorrisoBefore');
const sorrisoBar = document.getElementById('sorrisoBar');
const sorrisoSlider = document.getElementById('sorrisoSlider');

sorrisoAfter.style.backgroundImage = dadosTratamentos.implantes.after;
sorrisoBefore.style.backgroundImage = dadosTratamentos.implantes.before;

function switchTratamento(tipo) {
    document.getElementById('tabImplantes').classList.remove('active');
    document.getElementById('tabClareamento').classList.remove('active');

    if (tipo === 'implantes') {
        document.getElementById('tabImplantes').classList.add('active');
    } else {
        document.getElementById('tabClareamento').classList.add('active');
    }

    sorrisoAfter.style.backgroundImage = dadosTratamentos[tipo].after;
    sorrisoBefore.style.backgroundImage = dadosTratamentos[tipo].before;

    sorrisoBefore.style.width = '50%';
    sorrisoBar.style.left = '50%';
}

let isDragging = false;
let startX = 0;
let startY = 0;

function handleSorrisoMove(e) {
    // Detecta se é toque ou mouse
    let clientX = e.clientX;
    let clientY = e.clientY;

    if (e.touches && e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
    }

    // Se o evento for um início de toque (touchstart), guarda a posição inicial
    if (e.type === 'touchstart') {
        isDragging = true;
        startX = clientX;
        startY = clientY;
        return;
    }

    if (e.type === 'touchend' || e.type === 'mouseleave') {
        isDragging = false;
        return;
    }

    // Se estiver arrastando no celular, verifica se o movimento é intencional para os lados
    if (e.type === 'touchmove') {
        const deltaX = Math.abs(clientX - startX);
        const deltaY = Math.abs(clientY - startY);

        // Se o movimento vertical for maior que o horizontal, o usuário quer rolar a página.
        // Então ignoramos o slider para não travar a tela dele.
        if (deltaY > deltaX) {
            return;
        }
    }

    // Executa o movimento do slider se passou no teste de intenção
    const rect = sorrisoSlider.getBoundingClientRect();
    let x = clientX - rect.left;

    if (x < 0) x = 0;
    if (x > rect.width) x = rect.width;

    const pct = (x / rect.width) * 100;
    sorrisoBefore.style.width = pct + '%';
    sorrisoBar.style.left = pct + '%';
}

// Ouvintes de eventos atualizados para garantir suavidade e segurança de UX
sorrisoSlider.addEventListener('mousemove', handleSorrisoMove);
sorrisoSlider.addEventListener('touchstart', handleSorrisoMove, { passive: true });
sorrisoSlider.addEventListener('touchmove', handleSorrisoMove, { passive: true });
sorrisoSlider.addEventListener('touchend', handleSorrisoMove);