interface TraductorProps { }

const TraductorProps: React.FC<TraductorProps> = () => {
  const traducir = () => {

    const numero1 = parseFloat((document.querySelector('.form-control') as HTMLInputElement).value);
    if (numero1 < 1 || numero1 > 1000) {
    return "Número fuera de rango";
  }

  if (numero1 === 1000) {
    return "mil";
  }

  const unidades = [
    "", "uno", "dos", "tres", "cuatro",
    "cinco", "seis", "siete", "ocho", "nueve"
  ];

  const especiales = [
    "diez", "once", "doce", "trece", "catorce",
    "quince", "dieciséis", "diecisiete",
    "dieciocho", "diecinueve"
  ];

  const decenas = [
    "", "", "veinte", "treinta", "cuarenta",
    "cincuenta", "sesenta", "setenta",
    "ochenta", "noventa"
  ];

  const centenas = [
    "", "ciento", "doscientos", "trescientos",
    "cuatrocientos", "quinientos",
    "seiscientos", "setecientos",
    "ochocientos", "novecientos"
  ];

  if (numero1 === 100) {
    return "cien";
  }

  let resultado = "";

  const centena = Math.floor(numero1 / 100);
  const resto = numero1  % 100;

  if (centena > 0) {
    resultado += centenas[centena] + " ";
  }

  if (resto < 10) {
    resultado += unidades[resto];
  }
  else if (resto >= 10 && resto <= 19) {
    resultado += especiales[resto - 10];
  }
  else if (resto >= 20 && resto <= 29) {

    if (resto === 20) {
      resultado += "veinte";
    } else {
      resultado += "veinti" + unidades[resto % 10];
    }

  }
  else {

    const decena = Math.floor(resto / 10);
    const unidad = resto % 10;

    resultado += decenas[decena];

    if (unidad > 0) {
      resultado += " y " + unidades[unidad];
    }

    alert(`El número ${numero1} se traduce a: ${resultado.trim()}`);
  }
    
  };
  return (
    <div id="container">
        introduce un numero del 1 al 1000
      <input type="number" className="form-control" placeholder="Número" />
      <button className="btn btn-primary" onClick={traducir}>
        Traducir
      </button>
    </div>
  );
};

export default TraductorProps;