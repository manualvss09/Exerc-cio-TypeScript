export function buscarPorId<T extends { id: number }>(
  lista: T[],
  id: number
): T | undefined {
  //   for (let i = 0; i < lista.length; i++) {
  //     if (lista[i].id === id) {
  //       return lista[i];
  //     }
  //   }
  //   return undefined;
  return lista.find((item) => item.id === id);
}

  // undefined - caso não encontre
  //<T> é um "espaço reservado" 