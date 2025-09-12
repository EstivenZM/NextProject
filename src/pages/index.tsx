import { useState } from "react"

type values = number


export default function Home() {
    //----result es la variable, setResult es la funcion que hace que la variable cambie y userState es el valor iniciar de result
    const [result , setResult] = useState(0)

    const handleClick = () => {
        const sumResult = sum(5, 5)
        setResult(sumResult)

    }

    const sum = (a: values, b: values): values => { return a + b }


    //Retorna HTML
    return (
        //El return solo retorna una etiqueta HTML, por eso, se inserta todo el contenido en una especie de container
        <section>
            <div>
                Hola mundo
            </div>
            <div>
                {/* Con las llaves se le dice a react que ahi insertare funcionalidad */}
                {result}
            </div>

            <button onClick={handleClick} className='bg-blue-700 rounded-md p-3 hover:bg-blue-500'> Sumar y mostrar </button>

        </section>

    );
}
