function CalcularRank(saldo){
        if(saldo < 10)
            return "Ferro";
        else if(saldo < 20)
            return "Bronze";
        else if(saldo < 50)
            return "Prata";
        else if(saldo < 80)
            return "Ouro";
        else if(saldo < 90)
            return "Diamante";
        else if(saldo < 100)
            return "Lendário";
        else 
            return "Imortal";
}

function CalcularDados() {
    let vitorias = document.getElementById('numVitorias').value;
    let derrotas = document.getElementById('numDerrotas').value;

    let saldoVitorias = vitorias - derrotas;
    alert("O Herói tem de saldo de "+ saldoVitorias +" vitorias está no nível " + CalcularRank(saldoVitorias)  );
}

document.getElementById("numVitorias").addEventListener("input", function() {
  this.value = this.value.replace(/\D/g, '');
});
document.getElementById("numDerrotas").addEventListener("input", function() {
  this.value = this.value.replace(/\D/g, '');
});