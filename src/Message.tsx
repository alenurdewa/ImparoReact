//PascalCasing
//Creazione di un componente React che mostra un messaggio
function Message() {
   
    //variabile, puo essere richiamata mettendola tra parentesi graffe
    const name = 'Alessandro';
    
    //if case 
    if(name){
        //JSX: JavaScript XML, è una sintassi che permette di scrivere HTML all'interno di JavaScript
        return <h1>Hello {name}</h1>; //per chiamare name uso le parentesi graffe
    }else{
        return <h1>Hello World</h1>;
    }
    
}

export default Message;