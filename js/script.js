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
            
            if(tipo === 'implantes') {
                document.getElementById('tabImplantes').classList.add('active');
            } else {
                document.getElementById('tabClareamento').classList.add('active');
            }

            sorrisoAfter.style.backgroundImage = dadosTratamentos[tipo].after;
            sorrisoBefore.style.backgroundImage = dadosTratamentos[tipo].before;
            
            sorrisoBefore.style.width = '50%';
            sorrisoBar.style.left = '50%';
        }

        function handleSorrisoMove(e) {
            const rect = sorrisoSlider.getBoundingClientRect();
            let clientX = e.clientX;
            if (e.touches && e.touches.length > 0) clientX = e.touches[0].clientX;
            let x = clientX - rect.left;
            if (x < 0) x = 0;
            if (x > rect.width) x = rect.width;
            const pct = (x / rect.width) * 100;
            sorrisoBefore.style.width = pct + '%';
            sorrisoBar.style.left = pct + '%';
        }
        sorrisoSlider.addEventListener('mousemove', handleSorrisoMove);
        sorrisoSlider.addEventListener('touchmove', handleSorrisoMove, { passive: true });