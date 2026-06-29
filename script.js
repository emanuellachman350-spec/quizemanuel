const respostas = {
    pergunta1: "p1b",
    pergunta2: "saque",
    pergunta3: "bloqueio",
    pergunta4: "1895-02-09",
    pergunta7: "Estados Unidos",
    pergunta8: "manchete"
};

function corrigirQuiz() {
    let pontos = 0;

    // Pergunta 1
    const p1 = document.querySelector('input[name="pergunta1"]:checked');
    if (p1 && p1.id === respostas.pergunta1) {
        pontos++;
    }

    // Pergunta 2
    const p2 = document.getElementById("p2").value.trim().toLowerCase();
    if (p2 === respostas.pergunta2) {
        pontos++;
    }

    // Pergunta 3
    const p3 = document.getElementById("p3").value.trim().toLowerCase();
    if (p3 === respostas.pergunta3) {
        pontos++;
    }

    // Pergunta 4
    const p4 = document.getElementById("p4").value;
    if (p4 === respostas.pergunta4) {
        pontos++;
    }

    // Pergunta 5 (checkbox)
    const corretos = ["p5a", "p5b", "p5c", "p5e"];

    let acertou = true;

    document.querySelectorAll('input[name="pergunta5"]').forEach(item => {
        if (corretos.includes(item.id)) {
            if (!item.checked) acertou = false;
        } else {
            if (item.checked) acertou = false;
        }
    });

    if (acertou) pontos++;

    // Pergunta 6
    const p6 = document.getElementById("p6");
    if (p6.files.length > 0) {
        pontos++;
    }

    // Pergunta 7
    const p7 = document.getElementById("p7").value;
    if (p7 === respostas.pergunta7) {
        pontos++;
    }

    // Pergunta 8
    const p8 = document.getElementById("p8").value.trim().toLowerCase();
    if (p8 === respostas.pergunta8) {
        pontos++;
    }

    let mensagem = "";

    if (pontos <= 2) {
        mensagem = "Vai aprender sobre o vôlei rapaz...";
    } else if (pontos <= 5) {
        mensagem = "Você conhece bem sobre Vôlei.";
    } else if (pontos <= 7) {
        mensagem = "Muito bom! Você entende bastante sobre esse esporte.";
    } else {
        mensagem = "Perfeito! Você é fã de Vôlei.";
    }

    document.getElementById("resultado").innerHTML =
        `<h3>Você acertou ${pontos} de 8 questões.</h3>
         <p>${mensagem}</p>`;
}