import http from 'node:http'



const app = http.createServer((peticion, respuesta)=>{
    if(peticion.method === 'get'){

    }
    if(peticion.url === '/'){
        respuesta.statusCode=200 //nunca abajo de END.
        respuesta.end('estas en la ruta')
    }
    respuesta.end('ruta no encontrada')


    console.log('peticion recibida')
    respuesta.end('enviando respuesta al servidor')
    console.log(peticion.url)
    respuesta.leg
})


app.listen(3000,()=>{
    console.log('servidor corriendo en http://localhost:3000')
})