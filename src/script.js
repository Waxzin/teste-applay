


const STORAGE_KEY = 'candidatos';
const IDADE_MINIMA = 16; // const para que candidato precise ter mais de 16 anos

const CANDIDATOS_INICIAIS = [
  { id: "1", cpf: "42604610876", nome: "Lucas Vieira Dias", celular: "11957770782", email: "lvdias98@gmail.com", sexo: "Masculino", nascimento: "01/12/1998", skills: { html: true, css: true, js: true } },
  { id: "2", cpf: "52998224725", nome: "Nelson Santana", celular: "11957770782", email: "lvdias98@gmail.com", sexo: "Masculino", nascimento: "01/12/1998", skills: { html: true, css: true, js: true } },
];

let candidatos = lerStorage();
let idParaRemover = null;

const candidatoModal = new bootstrap.Modal(document.getElementById('candidatoModal'));
const removerModal = new bootstrap.Modal(document.getElementById('removerModal'));

/* Local storage */

function lerStorage() {
  try {
    const salvo = localStorage.getItem(STORAGE_KEY);
    return salvo === null ? CANDIDATOS_INICIAIS : JSON.parse(salvo) || [];
  } catch (e) {
    return CANDIDATOS_INICIAIS;
  }
}

function salvarStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(candidatos));
}

/* Parte de Utilitários diz se os campos são validos */
const esc = (s) => $('<div>').text(s).html();
const soNumeros = (s) => String(s).replace(/\D/g, '');
const formatarCpf = (s) => soNumeros(s).replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
const formatarCelular = (s) => soNumeros(s).replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');

function iniciais(nome) {
  const p = nome.split(' ').filter(Boolean);
  return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase();
}

function calcularIdade(iso) {
  const [a, m, d] = iso.split('-').map(Number);
  const hoje = new Date();
  let idade = hoje.getFullYear() - a;
  if (hoje.getMonth() + 1 < m || (hoje.getMonth() + 1 === m && hoje.getDate() < d)) idade--;
  return idade;
}

function cpfValido(valor) {
  const c = soNumeros(valor);
  if (c.length !== 11 || /^(\d)\1+$/.test(c)) return false;
  for (let t = 9; t < 11; t++) {
    let soma = 0;
    for (let i = 0; i < t; i++) soma += Number(c[i]) * (t + 1 - i);
    if (((soma * 10) % 11) % 10 !== Number(c[t])) return false;
  }
  return true;
}

/* Campo de validação que estava no código anterior*/

function validar(c, nascimentoISO) {
  const e = {};

  if (!c.cpf) e.cpf = 'Informe o CPF.';
    else if (!cpfValido(c.cpf)) e.cpf = 'CPF inválido. Confira os números.';
        else if (candidatos.some((x) => soNumeros(x.cpf) === c.cpf && String(x.id) !== String(c.id))) e.cpf = 'Este CPF já está cadastrado.';

  if (!c.nome) e.nome = 'Informe o nome.';
    else if (c.nome.split(' ').length < 2) e.nome = 'Informe nome e sobrenome.';

  if (!c.celular) e.celular = 'Informe o celular.';
    else if (c.celular.length !== 11) e.celular = 'Celular incompleto. Use DDD + 9 dígitos.';

  if (!c.email) e.email = 'Informe o e-mail.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.email)) e.email = 'E-mail inválido.';

  if (!nascimentoISO) e.nascimento = 'Informe a data.';
    else if (calcularIdade(nascimentoISO) <= IDADE_MINIMA) e.nascimento = `O candidato precisa ter mais de ${IDADE_MINIMA} anos.`;

  if (!c.skills.html && !c.skills.css && !c.skills.js) e.habilidades = 'Selecione ao menos uma habilidade.';
    
  return e;
}


/* Função mostrar erros  */

function mostrarErros(erros) {
  $('.is-invalid').removeClass('is-invalid');
    $('[data-erro]').text('').removeClass('d-block');
    
    Object.entries(erros).forEach(([campo, msg]) => {
        $('#' + campo).addClass('is-invalid');
        $(`[data-erro="${campo}"]`).text(msg).addClass('d-block');
  });
}

/* Edição de Modal de cadastro  */


function limparFormulario() {
    $('#id, #cpf, #nome, #celular, #email, #nascimento').val('');
    $('#sexoMasculino').prop('checked', true);
    $('#skillHtml, #skillCss, #skillJs').prop('checked', false);
     $('#candidatoModalLabel').text('Novo candidato');
  mostrarErros({});
}


/* Função Abrir modal  */

function abrirModal(candidato) {
  limparFormulario();

  if (candidato) {
    $('#candidatoModalLabel').text('Editar candidato');
    $('#id').val(candidato.id);
    $('#cpf').val(formatarCpf(candidato.cpf));
    $('#nome').val(candidato.nome);
    $('#celular').val(formatarCelular(candidato.celular));
    $('#email').val(candidato.email);
    $(candidato.sexo == 'Masculino' ? '#sexoMasculino' : '#sexoFeminino').prop('checked', true);
    $('#nascimento').val(candidato.nascimento.split('/').reverse().join('-'));
    $('#skillHtml').prop('checked', candidato.skills.html);
    $('#skillCss').prop('checked', candidato.skills.css);
    $('#skillJs').prop('checked', candidato.skills.js);
  }

  candidatoModal.show();
}


/* Fechamento de Modal */

function fecharModal() {
  candidatoModal.hide();
}

/* Salvamento */

function salvar() {
  const id = $('#id').val();
  const nascimentoISO = $('#nascimento').val();
  const candidato = {
    id: id != '' ? id : String(new Date().getTime()),
    cpf: soNumeros($('#cpf').val()),
    nome: $('#nome').val().trim().replace(/\s+/g, ' '),
    celular: soNumeros($('#celular').val()),
    email: $('#email').val().trim(),
    sexo: $('#sexoMasculino').is(':checked') ? 'Masculino' : 'Feminino',
    nascimento: nascimentoISO.split('-').reverse().join('/'),
    skills: {
      html: $('#skillHtml').is(':checked'),
      css: $('#skillCss').is(':checked'),
      js: $('#skillJs').is(':checked'),
    },
  };

  /* Função de Erros  */
  const erros = validar(candidato, nascimentoISO); mostrarErros(erros);
    if (Object.keys(erros).length) return;


  if (id != '') {
    candidatos = candidatos.map((c) => (String(c.id) === String(candidato.id) ? candidato : c));
  } 
    else {
    candidatos.push(candidato);
  }

  salvarStorage();
  fecharModal();
  listarCandidatos();
}

/* Remover pelo ID + Confirmação */
function removerCandidato(id) {
  const candidato = candidatos.find((c) => String(c.id) === String(id));
    if (!candidato) return;
    idParaRemover = candidato.id;
    
    $('#nomeRemover').text(candidato.nome);
        removerModal.show();
}


function confirmarRemocao() {
  candidatos = candidatos.filter((c) => String(c.id) !== String(idParaRemover));
    idParaRemover = null;
    salvarStorage();
    
    removerModal.hide();
    listarCandidatos();
}

/* Lista */
function listarCandidatos() {
  const tabela = document.getElementById('table-body');

  tabela.innerHTML = candidatos
    .map((c) => {
      const skills = [];
        if (c.skills.html) skills.push('HTML');
            if (c.skills.css) skills.push('CSS');
                if (c.skills.js) skills.push('JS');

      return `
        
      <tr>
          <td><div class="who"><span class="avatar">${esc(iniciais(c.nome))}</span>
            <div><strong>${esc(c.nome)}</strong><small>${esc(c.email)}</small></div></div></td>
          <td>${formatarCpf(c.cpf)}</td>
          <td>${formatarCelular(c.celular)}</td>
          <td>${esc(c.sexo)}</td>
          <td>${esc(c.nascimento)}</td>
          <td>${skills.map((s) => `<span class="chip">${s}</span>`).join('')}</td>
          <td class="text-end">
            <button type="button" class="btn btn-sm btn-outline-ink" onclick="abrirModal(candidatos.find(x => String(x.id) === '${c.id}'))">Editar</button>
            <button type="button" class="btn btn-sm btn-outline-danger" onclick="removerCandidato('${c.id}')">Remover</button>
            </td>
        </tr>`;
    })
    .join('');

  $('#total').text(candidatos.length);
  filtrar();
}

// Filtro da tabela
function filtrar() {
  const valor = $('#search').val().toLowerCase();
    $('#candidatos tbody tr').each(function () {
        $(this).toggle($(this).text().toLowerCase().indexOf(valor) > -1);
  });
    $('#vazio').toggleClass('d-none', $('#table-body tr:visible').length > 0);
}

/* Inicialização */
$(document).ready(function () {
    $('#cpf').mask('000.000.000-00');
    $('#celular').mask('(00) 00000-0000');
    $('#nascimento').attr('max', new Date().toISOString().split('T')[0]);

    $('#search').on('input', filtrar);

  
    // Limpa o erro do campo assim que a pessoa volta a mexer nele
    $('#candidatoModal').on('input change', 'input', function () {
        const campo = this.id.startsWith('skill') ? 'habilidades' : this.id;
    
        $(this).removeClass('is-invalid');
        $(`[data-erro="${campo}"]`).text('').removeClass('d-block');
  });

  // Enter dentro dos campos salva, sem recarregar a página
  $('#candidatoModal').on('keydown', 'input', function (ev) {
    if (ev.key === 'Enter') {
      ev.preventDefault();
      salvar();
    }
  });

  // Fechar pelo X, pelo ESC ou clicando fora faz com que o formulario zere
 
  $('#candidatoModal').on('hidden.bs.modal', limparFormulario);
  listarCandidatos();
});