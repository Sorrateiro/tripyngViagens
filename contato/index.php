<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>contato</title>
    <link rel="stylesheet" href="../estilos/estilooutros.css">
    <link rel="stylesheet" href="../estilos/FarstMobile.css">
    <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined" rel="stylesheet">
    <script src="../js/script.js" defer></script>
</head>
<body>
    <header>
    
    <h1>Triping Viagens</h1>    
    <span class="material-symbols-outlined" id="amburguer" onclick="menuclick()">
menu
</span>
    <menu id="menu"> 
        <ul>
            <li><a href="#home" target="_blank" rel="noopener noreferrer">Início</a></li>
            <li><a href="#about"  rel="noopener noreferrer">Sobre</a></li>
            <li><a href="#contact" target="_blank" rel="noopener noreferrer">Contato</a></li>
        </ul>
    </menu>
</header>
<main>
    <h2>Contato</h2>
    <p>Entre em contato conosco para planejar sua próxima viagem dos sonhos! Estamos aqui para ajudar a tornar suas férias inesquecíveis. Envie um e-mail para <a href="mailto:contato@tripyngviagens.com">contato@tripyngviagens.com</a>.</p>
    <h2>Informações de Contato</h2>
    <p>Telefone: (00) 0000-0000</p>
    <p>Endereço: Rua Exemplo, 123, Cidade, Estado, CEP 00000-000</p>
    <h2>ou cadastre-se que entraremos em contato</h2>
    <form action="submit_form.php" method="post">
        <label for="name">Nome:</label><br>
        <input type="text" id="name" name="name" required><br><br>
        <label for="email">E-mail:</label><br>
        <input type="email" id="email" name="email" required><br><br>
        <label for="message">Mensagem:</label><br>
        <textarea id="message" name="message" rows="4" required></textarea><br><br>
        <input type="submit" value="Enviar">
    </form>
</main>
<footer>
    <p>&copy; 2024 Triping Viagens. Todos os direitos reservados.</p><br>
    <p>cnpj: 00.000.000/0001-00</p><br>
    <p>Endereço: Rua Exemplo, 123, Cidade, Estado, CEP 00000-000</p><br>
    <p>Telefone: (00) 0000-0000</p><br>
    <p><a href="http://" target="_blank" rel="noopener noreferrer" id="about">sobre nós</a></p>
</footer>

</body>
</html>