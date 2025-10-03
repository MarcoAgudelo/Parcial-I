document.getElementById("btnConvertir").addEventListener("click", function() {
    const tmp = parseFloat(document.getElementById("temp").value);
    const tipo = document.getElementById("tipo").value;

    let resultado;

    if (tipo === "c") {
        resultado = (tmp - 32) * 5 / 9;
        alert(tmp + 'F = '+resultado.toFixed(2)+' C');
    }
    else if (tipo === "f") {
        resultado = (tmp * 9 / 5) + 32;
        alert(tmp + 'C = '+resultado.toFixed(2)+ ' F');
        
    }
    else{
        alert('Ingrese un valor correcto');
    }
});
document.getElementById("btnCalcular").addEventListener("click", function() {
    const nombre = document.getElementById("nombre").value;
    const edad = parseFloat(document.getElementById("edad").value);
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);
    const sexo = document.getElementById("sexo").value;

    let valor;

    if (sexo === "hombre") {
        valor = ((10 * peso) + (6,25 * altura) - (5 * edad) + 5);
        alert(nombre + ' tu tmb es de '+valor.toFixed(2)+ ' calorias por dia');

    }else if (sexo === "mujer") {
        valor = ((10 * peso) + (6,25 * altura) - (5 * edad) - 161);
        alert(nombre + ' tu tmb es de '+valor.toFixed(2)+ ' calorias por dia');
        
    } else {
        alert('Ingrese Valore validos');
        
    }

});
