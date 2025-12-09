
window.alert("Ingresa tres numeros.");

let lista =[] //array vacio llamado lista
for (let i =0; i<3 ; i++){
    let contador= i + 1;
    let num =parseFloat(prompt(`Ingrese  numero ${contador} :`));
    lista.push(num); 
}   
do {
    n= 0;
    for (let i =1; i<lista.length; i++)
        if(lista[i-1] > lista [i]){
            temp = lista[i-1]; // variable temporal?
            lista [i-1] = lista[i];
            lista[i]=temp;
            n=i;
        }
} while (n !=0);

if (lista[0]==lista[lista.length-1]) {
    document.writeln("Los tres numeros son iguales");
}
else{
    document.writeln(`Los numeros ingresados son ${lista}`); 
    document.writeln(`<br/> El menor de los números que ingresaste es ${lista[0]}`);
    document.writeln(`<br/> El mayor de los números ingresados es  ${lista[lista.length-1]}`);

}