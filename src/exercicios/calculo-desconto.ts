export const calculoDesconto = (valor: number, categoria: string):number => {
   if(categoria === "Eletronicos"){
       return valor * 0.9;
   }
   if(categoria === "Vestuario"){
       return valor *0.95;
   }
   return -1;
};

console.log(calculoDesconto(3000, "Eletronicos"));