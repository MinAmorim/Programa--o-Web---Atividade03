function validarCampoTextoObrigatorio(id) {
  var el = document.getElementById(id);
  if (el == null) {
    alert("O elemento nÃ£o existe");
    return false;
  }
  if (el.value == null || el.value.length == 0 || (/^\s $/.test(el.value))) {
    alert("Informe algum texto vÃ¡lido");
    return false;
  }
  return true;
}

function validarCampoCheckbox(id) {
  var el = document.getElementById(id);
  if (el == null) {
    alert("O elemento nÃ£o existe");
    return false;
  }
  if (el.checked) {
    alert("Elemento selecionado");
    return true;
  } else {
    alert("Elemento nÃ£o selecionado");
    return false;
  }
}


function validarCampoTextoTamanho(id, minimo, maximo) {

    var texto = document.getElementById("campoTexto").value.trim();

        if (texto === "") {
            alert("O campo é obrigatório. Por favor, preencha-o.");
            return false;
        }

        if (texto.length < 1) {
            alert("O campo deve conter pelo menos 1 caractere.");
            return false;
        }

        if (texto.length > 10) {
            alert("O campo deve conter no máximo 10 caracteres.");
            return false;
        }

            alert("Campo preenchido corretamente!");
        return true;
        
}


function verificarNumero() {
  var valor = document.getElementById("campoNumero").value.trim();

    if (valor === "") {
      alert("O campo é obrigatório. Por favor, digite um número.");
      return false;
    }

    var numero = Number(valor);

    if (!Number.isInteger(numero) || numero <= 0) {
      alert("Por favor, digite um número inteiro positivo válido.");
      return false;
      }

    alert("Número válido!");
    return true;
}
    


function verificarSelecao() {
  var selecao = document.getElementById("opcao").value;

    if (selecao === "") {
      alert("Por favor, selecione uma opção válida.");
      return false;
      }

    alert("Opção válida selecionada!");
    return true;
}



function contarCheckboxes() {
  var checkboxes = document.querySelectorAll('input[type="checkbox"]');
            
  var contador = 0;
  for (var i = 0; i < checkboxes.length; i++) {
    if (checkboxes[i].checked) {
      contador++;
    }
  }

  alert("Você selecionou " + contador + " opção(ões).");
}


function verificarRadio() {
  var radios = document.getElementsByName("genero");
  var selecionado = false;

  for (var i = 0; i < radios.length; i++) {
    if (radios[i].checked) {
      selecionado = true;
      break;
      }
    }

    if (selecionado) {
      alert("Pelo menos uma opção foi selecionada!");
    } else {
      alert("Por favor, selecione uma opção antes de continuar.");
      }
}




function validarFormulario(event) {
  event.preventDefault();
  var nome = document.getElementById("nome").value.trim();
  var login = document.getElementById("login").value.trim();
  var senha = document.getElementById("senha").value.trim();
  if (nome === "" || login === "" || senha === "") {
    alert("Por favor, preencha todos os campos obrigatórios.");
    return false;
    }
  var regexSenhaForte = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{4,}$/;

  if (!regexSenhaForte.test(senha)) {
    alert("A senha deve conter pelo menos:\n- 1 letra maiúscula\n- 1 letra minúscula\n- 1 caractere especial\n- E no mínimo 4 caracteres.");
    return false;
    }

    alert("Formulário enviado com sucesso!");
    return true;
}