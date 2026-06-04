interface MetodoTablaMultiplicar { }

const MetodoTablaMultiplicar: React.FC<MetodoTablaMultiplicar> = () => {
  const multiplicar = () => {
    const numero1 = parseFloat((document.querySelector('.form-control') as HTMLInputElement).value);
    for (let i = 1; i <= 13; i++) {
      const resultado = numero1 * i;
      alert(`${numero1} x ${i} = ${resultado}`);
    }
  };
  return (
    <div id="container">
       <span>Multiplicación</span>
       <span>Ingresa un numero</span>
      <input type="number" className="form-control" placeholder="Número 1" />
      <button className="btn btn-primary" onClick={multiplicar}>
        Multiplicar
      </button>
    </div>
  );
};

export default MetodoTablaMultiplicar;