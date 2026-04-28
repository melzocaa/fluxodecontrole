const menu = 19;

switch (menu) {
    case 1:
        console.log("Exercício 1 selecionando. Executando...\n");
        ex01();
        break;

    case 2:
        console.log("Exercício 2 selecionando. Executando...\n");
        ex02();
        break;

    case 3:
        console.log("Exercício 3 selecionando. Executando...\n");
        ex03();
        break;

    case 4:
        console.log("Exercício 4 selecionando. Executando...\n");
        ex04();
        break;

    case 5:
        console.log("Exercício 5 selecionando. Executando...\n");
        ex05();
        break;

    case 6:
        console.log("Exercício 6 selecionando. Executando...\n");
        ex06();
        break;

    case 7:
        console.log("Exercício 7 selecionando. Executando...\n");
        ex07();
        break;

    case 8:
        console.log("Exercício 8 selecionando. Executando...\n");
        ex08();
        break;

    case 9:
        console.log("Exercício 9 selecionando. Executando...\n");
        ex09();
        break;

    case 10:
        console.log("Exercício 10 selecionando. Executando...\n");
        ex10();
        break;

    case 11:
        console.log("Exercício 11 selecionando. Executando...\n");
        ex11();
        break;

    case 12:
        console.log("Exercício 12 selecionando. Executando...\n");
        ex12();
        break;

    case 13:
        console.log("Exercício 13 selecionando. Executando...\n");
        ex13();
        break;

    case 14:
        console.log("Exercício 14 selecionando. Executando...\n");
        ex14();
        break;

    case 15:
        console.log("Exercício 15 selecionando. Executando...\n");
        ex15();
        break;

    case 16:
        console.log("Exercício 16 selecionando. Executando...\n");
        ex16();
        break;

    case 17:
        console.log("Exercício 17 selecionando. Executando...\n");
        ex17();
        break;

    case 18:
        console.log("Exercício 18 selecionando. Executando...\n");
        ex18();
        break;

    case 19:
        console.log("Exercício 19 selecionando. Executando...\n");
        ex19();
        break;

    case 20:
        console.log("Exercício 20 selecionando. Executando...\n");
        ex20();
        break;
}


// EXERCÍCIOS

function ex01() {
    const n = 1;

    if (n > 0) console.log("Positivo");
    else console.log("Negativo");
}

// -------------------------------

function ex02() {
    const n = 5;

    if (n % 2 === 0) console.log("Par");
    else console.log("Ímpar");
}

// -------------------------------

function ex03() {
    const turno = "N";

    if (turno === "M") console.log("Bom dia");
    else if (turno === "T") console.log("Boa tarde");
    else if (turno === "N") console.log("Boa noite");
}

// -------------------------------

function ex04() {
    const a = 10, b = 20;

    console.log(a > b ? a : b);
}

// -------------------------------

function ex05() {
    const n = -5;

    console.log(n >= 0 ? "Positivo" : "Negativo");
}

// -------------------------------

function ex06() {
    const opcao = 2;

    switch (opcao) {
        case 1: console.log("Início"); break;
        case 2: console.log("Sobre"); break;
        case 3: console.log("Sair"); break;
    }
}

// -------------------------------

function ex07() {
    let i = 1;

    while (i <= 5) {
        console.log(i);
        i++;
    }
}

// -------------------------------

function ex08() {
    let i = 5;

    do {
        console.log(i);
        i--;
    } while (i >= 1);
}

// -------------------------------

function ex09() {
    for (let i = 1; i <= 10; i++) {
        console.log(i);
    }
}

// -------------------------------

function ex10() {
    let soma = 0;

    for (let i = 1; i <= 10; i++) {
        soma += i;
    }

    console.log(soma);
}

// -------------------------------

function ex11() {
    const arr = [1, 2, 3];

    for (let i = 0; i < arr.length; i++) {
        console.log(arr[i]);
    }
}

// -------------------------------

function ex12() {
    const nomes = ["Ana", "João", "Carlos"];

    for (let n of nomes) {
        console.log(n);
    }
}

// -------------------------------

function ex13() {
    const usuario = {
        nome: "Lucas",
        idade: 20,
        curso: "ADS"
    };

    for (let k in usuario) {
        console.log(k + ": " + usuario[k]);
    }
}

// -------------------------------

function ex14() {
    for (let i = 1; i <= 10; i++) {
        if (i === 5) break;
        console.log(i);
    }
}

// -------------------------------

function ex15() {
    for (let i = 1; i <= 10; i++) {
        if (i === 7) continue;
        console.log(i);
    }
}

// -------------------------------

function ex16() {
    const nota = 8;

    if (nota < 6) console.log("Reprovado");
    else if (nota < 8) console.log("Recuperação");
    else if (nota >= 8) console.log("Aprovado");
}


// -------------------------------

function ex17() {
    const n = 5;

    for (let i = 1; i <= 10; i++) {
        console.log(`${n} x ${i} = ${n * i}`);
    }
}

// -------------------------------

function ex18() {
    const arr = [1, "a", 2, true, 3];
    let count = 0;

    for (let v of arr) {
        if (typeof v === "number") count++;
    }

    console.log(count);
}

// -------------------------------

function ex19() {
    const palavra = "omississimo";

    const reversa = palavra.split("").reverse().join("");

    if (palavra === reversa) {
        console.log("Palíndromo");
    } else {
        console.log("Não é palíndromo");
    }
}

// -------------------------------

function ex20() {
    let opcoes = 3;

    while (opcoes !== 3) {
        switch (op) {
            case 1:
                console.log("Olá");
                break;
            case 2:
                console.log("Teste");
                break;
            case 3:
                console.log("Saindo...");
                break;
        }
    }

    console.log("Menu encerrado");
}