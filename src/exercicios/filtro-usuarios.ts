export interface User{id: number; nome:string; email:string;}
 export const pegarUsuario = (usuario:User[]):string[] => {
    return usuario.map(u => u.nome)
    }
