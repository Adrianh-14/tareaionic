interface CalculadoraProps { }

const CalculadoraProps: React.FC<CalculadoraProps> = () => {
  const sumar = () => {
    const numero1 = parseFloat((document.querySelector('.form-control') as HTMLInputElement).value);
    const numero2 = parseFloat((document.querySelector('.form-control2') as HTMLInputElement).value);
    const resultado = numero1 + numero2;
    alert(`El resultado de la suma es: ${resultado}`);
  };
  return (
    <div id="container">
       <span>Calculadora de Suma</span>
       <span>Ingresa un numero</span>
      <input type="number" className="form-control" placeholder="Número 1" />
      <span>Ingresa otro numero</span>
      <input type="number" className="form-control2" placeholder="Número 2" />
      <button className="btn btn-primary" onClick={sumar}>
        Sumar
      </button>
    </div>
  );
};

export default CalculadoraProps;