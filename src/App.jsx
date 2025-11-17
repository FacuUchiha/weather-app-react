import './App.css'

const App = ({ responses }) => {
    function iniciarBusqueda() {
        alert("salame")
    }
    return <div className='carta'>
        <h1>App de clima</h1>

        <form onSubmit={iniciarBusqueda} className="buscador">
            <input type="text" />
        </form>

        <div className="resultados-conteiner" >
            <p className="resultados"> Temperatura:{responses}</p>
            <p className="resultados">Precipitacion: {responses}</p>
            <p className="resultados">Humedad: {responses}</p>
        </div>


    </div>



}
export default App;

