 function menuclick() {
        const menu = document.getElementById('menu');
        if (menu.style.display === 'block') {
            menu.style.display = 'none';
        } else {
            menu.style.display = 'block';
        }
    }
    function mudoutamanho() {
        const menu = document.getElementById('menu');
        if (window.innerWidth >= 600) {
            menu.style.display = 'block';
        } else {
            menu.style.display = 'none';
        }

        
    }
    window.addEventListener('resize', mudoutamanho);
    window.addEventListener('load', mudoutamanho);
    Iniciol.addEventListener('click', menuclick);
    Sobrel.addEventListener('click', menuclick);
    Contatol.addEventListener('click', menuclick);

  
    function calculateTravelTime() {
        const origin = document.getElementById('inicio').value;
        const destination = document.getElementById('fim').value;
        let time;
        if (origin === 'Brasil' && destination === 'Salvador') {
            time = '2 horas e 30 minutos';
        } else if (origin === 'Brasil' && destination === 'Estados Unidos') {
            time = '2 horas e 30 minutos';
        } else if (origin === 'Brasil' && destination === 'Reino Unido') {
            time = '3 horas e 15 minutos';
        } else if (origin === 'Brasil' && destination === 'França') {
            time = '1 hora e 30 minutos';
        } else if (origin === 'Brasil' && destination === 'Japão') {
            time = '2 horas e 30 minutos';
        } else if (origin === 'Brasil' && destination === 'Estados Unidos') {
            time = '2 horas e 15 minutos';
        } else if (origin === 'Brasil' && destination === 'Reino Unido') {
            time = '3 horas e 15 minutos';
        } else if (origin === 'Brasil' && destination === 'França') {
            time = '1 hora e 30 minutos';
        } else if (origin === 'Brasil' && destination === 'Japão') {
            time = '2 horas e 30 minutos';
        } else if (origin === 'Estados Unidos' && destination === 'Brasil') {
            time = '2 horas e 15 minutos';
        } else if (origin === 'Estados Unidos' && destination === 'Reino Unido') {
            time = '3 horas e 15 minutos';
        } else if (origin === 'Estados Unidos' && destination === 'França') {
            time = '1 hora e 30 minutos';
        } else if (origin === 'Estados Unidos' && destination === 'Japão') {
            time = '2 horas e 30 minutos';
        } else if (origin === 'Reino Unido' && destination === 'Brasil') {
            time = '3 horas e 15 minutos';
        } else if (origin === 'Reino Unido' && destination === 'Estados Unidos') {
            time = '3 horas e 15 minutos';
        } else if (origin === 'Reino Unido' && destination === 'França') {
            time = '1 hora e 30 minutos';
        } else if (origin === 'Reino Unido' && destination === 'Japão') {
            time = '2 horas e 30 minutos';
        } else if (origin === 'França' && destination === 'Brasil') {
            time = '1 hora e 30 minutos';
        } else if (origin === 'França' && destination === 'Estados Unidos') {
            time = 'Tempo de viagem não disponível para esta rota.';
        } else if (origin === 'França' && destination === 'Reino Unido') {
            time = 'Tempo de viagem não disponível para esta rota.';
        } else if (origin === 'França' && destination === 'Japão') {
            time = 'Tempo de viagem não disponível para esta rota.';
        } else if (origin === 'Japão' && destination === 'Brasil') {
            time = '2 horas e 30 minutos';
        } else if (origin === 'Japão' && destination === 'Estados Unidos') {
            time = 'Tempo de viagem não disponível para esta rota.';
        } else if (origin === 'Japão' && destination === 'Reino Unido') {
            time = 'Tempo de viagem não disponível para esta rota.';
        } else if (origin === 'Japão' && destination === 'França') {
            time = 'Tempo de viagem não disponível para esta rota.';
        } else {
            time = 'Tempo de viagem não disponível para esta rota.';
        }
        document.getElementById('result').innerText = `Tempo estimado de viagem: ${time}`;
    }
    document.getElementById('calculate').addEventListener('click', calculateTravelTime);
