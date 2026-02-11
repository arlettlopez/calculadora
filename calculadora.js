/*let a=document.querySelector("#primerNumero")
let b=document.querySelector ("#segundoNumero");
let resultado=document.querySelector ("#resultado");

function sumar(){
    let suma= parseFloat (a.value) + parseFloat (b.value);
    resultado.textContent=suma;
}**/

let monto = document.querySelector("#monto");
let interes = document.querySelector("#interes");
let meses = document.querySelector("#meses");
let resultado = document.querySelector("#resultado");

monto.addEventListener("input", function () {
    let valor = monto.value.replace(/,/g, "");
    if (!isNaN(valor) && valor !== "") {
        monto.value = Number(valor).toLocaleString("en-US");
    }
});


function formatoDinero(valor) {
    return Number(valor).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function calcular() {

    let m = parseFloat(monto.value.replace(/,/g, ""));
    let i = parseFloat(interes.value);
    let t = parseInt(meses.value);

    if (!m || !i || !t) {
        resultado.innerHTML = `
        <div class="alert alert-primary mt-3">
        complete todos los campos
        </div>`;
        return;
    }

    let tasaMensual = i / 100 / 12;

    let cuota = m * (
        tasaMensual * Math.pow(1 + tasaMensual, t)
    ) / (
        Math.pow(1 + tasaMensual, t) - 1
    );

    let totalPagado = cuota * t;
    let intereses = totalPagado - m;

    resultado.innerHTML = `
    <div class="alert alert-primary mt-3">
        cuota mensual estimada:
        <strong>DOP ${formatoDinero(cuota)}</strong><br>
        total de intereses pagado:
        <strong>DOP ${formatoDinero(intereses)}</strong>
    </div>`;
}