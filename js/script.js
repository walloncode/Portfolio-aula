/* ============================================================
   Validação do formulário de contato
   - Sem envio real de e-mail (apenas valida e mostra sucesso)
   - Valida: nome, e-mail, telefone (número), data, select,
     radio, mensagem e checkbox de aceite
   ============================================================ */

const form = document.getElementById("form-contato");
const msgSucesso = document.getElementById("msg-sucesso");

/* Mostra uma mensagem de erro em um campo e marca o input */
function mostrarErro(idErro, idCampo, mensagem) {
  document.getElementById(idErro).textContent = mensagem;
  if (idCampo) document.getElementById(idCampo).classList.add("invalido");
}

/* Limpa todas as marcações de erro */
function limparErros() {
  document.querySelectorAll(".erro").forEach(e => (e.textContent = ""));
  document.querySelectorAll(".invalido").forEach(c => c.classList.remove("invalido"));
  msgSucesso.textContent = "";
}

form.addEventListener("submit", function (evento) {
  evento.preventDefault();   // impede o recarregamento da página
  limparErros();

  let valido = true;

  /* ---- Nome: mínimo 3 caracteres ---- */
  const nome = document.getElementById("nome").value.trim();
  if (nome.length < 3) {
    mostrarErro("erro-nome", "nome", "Informe seu nome (mínimo 3 letras).");
    valido = false;
  }

  /* ---- E-mail: formato válido via regex ---- */
  const email = document.getElementById("email").value.trim();
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(email)) {
    mostrarErro("erro-email", "email", "Digite um e-mail válido.");
    valido = false;
  }

  /* ---- Telefone: campo numérico com pelo menos 8 dígitos ---- */
  const telefone = document.getElementById("telefone").value.trim();
  if (telefone === "" || telefone.length < 8) {
    mostrarErro("erro-telefone", "telefone", "Informe um número com ao menos 8 dígitos.");
    valido = false;
  }

  /* ---- Data: obrigatória e não pode ser no passado ---- */
  const dataInput = document.getElementById("data");
  const dataValor = dataInput.value;
  if (dataValor === "") {
    mostrarErro("erro-data", "data", "Escolha uma data.");
    valido = false;
  } else {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    const dataEscolhida = new Date(dataValor + "T00:00:00");
    if (dataEscolhida < hoje) {
      mostrarErro("erro-data", "data", "A data não pode estar no passado.");
      valido = false;
    }
  }

  /* ---- Select: assunto obrigatório ---- */
  const assunto = document.getElementById("assunto").value;
  if (assunto === "") {
    mostrarErro("erro-assunto", "assunto", "Selecione um assunto.");
    valido = false;
  }

  /* ---- Radio: uma forma de retorno deve ser escolhida ---- */
  const retorno = form.querySelector('input[name="retorno"]:checked');
  if (!retorno) {
    mostrarErro("erro-retorno", null, "Escolha como prefere o retorno.");
    valido = false;
  }

  /* ---- Mensagem: mínimo 10 caracteres ---- */
  const mensagem = document.getElementById("mensagem").value.trim();
  if (mensagem.length < 10) {
    mostrarErro("erro-mensagem", "mensagem", "A mensagem deve ter ao menos 10 caracteres.");
    valido = false;
  }

  /* ---- Checkbox de aceite: obrigatório ---- */
  const aceite = document.getElementById("aceite");
  if (!aceite.checked) {
    mostrarErro("erro-aceite", null, "É preciso concordar para enviar.");
    valido = false;
  }

  /* ---- Resultado final ---- */
  if (valido) {
    msgSucesso.textContent = "✅ Mensagem validada com sucesso, " + nome + "! Em breve retornarei.";
    form.reset();
  } else {
    msgSucesso.textContent = "";
  }
});

/* Remove o destaque de erro assim que o usuário corrige o campo */
form.addEventListener("input", function (e) {
  if (e.target.classList.contains("invalido")) {
    e.target.classList.remove("invalido");
  }
});
