function validarCNPJ(cnpj) {
 
    cnpj = cnpj.replace(/[^\d]+/g,'');
 
    if(cnpj == '') return false;
     
    if (cnpj.length != 11)
        return false;
 
    // Elimina CNPJs invalidos conhecidos
    if (cnpj == "00000000000" || 
        cnpj == "11111111111" || 
        cnpj == "22222222222" || 
        cnpj == "33333333333" || 
        cnpj == "44444444444" || 
        cnpj == "55555555555" || 
        cnpj == "66666666666" || 
        cnpj == "77777777777" || 
        cnpj == "88888888888" || 
        cnpj == "99999999999")
        return false;
         
    // Valida DVs
    tamanho = cnpj.length - 2
    numeros = cnpj.substring(0,tamanho);
    digitos = cnpj.substring(tamanho);
    soma = 0;
    pos = tamanho ;
    for (i = tamanho; i >= 2; i--) {
      soma += numeros.charAt(tamanho - i) * pos--;
      if (pos < 2)
            pos = 9;
    }
    resultado = soma % 11 < 2 ? 0 : 11 - soma % 11;
    if (resultado != digitos.charAt(0))
        return false;
         
    tamanho = tamanho + 1;
    numeros = cnpj.substring(0,tamanho);
    soma = 0;
    pos = tamanho - 7;
    for (i = tamanho; i >= 1; i--) {
      soma += numeros.charAt(tamanho - i) * pos--;
      if (pos < 2)
            pos = 9;
    }
    resultado = soma % 11 < 2 ? 0 : 11 - soma % 11;
    if (resultado != digitos.charAt(1))
          return false;
           
    return true;
    
}


function validarCPF(cpf){
    return true;
};

function calcularcompra (email){
    let resultado;
    if(email < 0){
        return false;
    }else if(email < 100){
        resultado = email * 0.02
        
    }else if(email < 500){
        resultado = email * 0.07
    }else if(email < 1500){
        resultado = email * 0.12
    }else{
        resultado = email * 0.18
    }
    return resultado;
}


module.exports = {validarCNPJ, validarCPF, calcularcompra}
