# Módulo de Recrutamento — Gestão de Candidatos

Aplicação web voltada ao gerenciamento de candidatos dentro de um fluxo de recrutamento (`Recrutamento / Candidatos`), permitindo cadastro, visualização em tabela, validação de campos e remoção de registros.

## Funcionalidades Observadas

* **Listagem de candidatos:** Exibe o cabeçalho do módulo, contador de registros cadastrados e uma tabela contendo:
  * Candidato (nome e e-mail)
  * CPF
  * Celular
  * Sexo
  * Data de nascimento
  * Habilidades (tags como `HTML`, `CSS` e `JS`)
  * Ações (`Editar` e `Remover`)
* **Cadastro via modal (`Novo candidato`):** Abre um formulário modal com campos para:
  * CPF (com máscara numérica)
  * Nome completo (nome e sobrenome)
  * Celular (com máscara numérica)
  * E-mail
  * Data de nascimento (`dd/mm/aaaa`)
  * Sexo (`Masculino` ou `Feminino`)
  * Habilidades (`HTML`, `CSS`, `JS`)
  * Botões `Fechar` e `Salvar`
* **Validação de formulário:** Exibe mensagens de validação ao tentar salvar dados incompletos ou fora das regras, como:
  * CPF inválido / confira com a linha
  * Nome inválido / informe nome e sobrenome
  * Celular incompleto (com DDD + 9 dígitos)
  * Data de nascimento indicando restrição de idade mínima de 16 anos
* **Remoção de candidatos:** Permite excluir um candidato da lista diretamente pelo botão `Remover`.

## Telas e Demonstração

* **Lista de candidatos:** Visão geral da tabela com os dados do candidato cadastrado, habilidades em destaque e ações de `Editar` e `Remover`.
* **Modal de novo candidato:** Formulário de entrada com campos estruturados, seleção de sexo, habilidades e ações de `Fechar` e `Salvar`.
* **Fluxo demonstrado no vídeo:** Inclusão de novo candidato com preenchimento de dados e habilidades, teste de validações em campos inválidos e remoção de registros da listagem.

## Observações

* As tecnologias, dependências, endpoints e instruções de instalação/execução não aparecem nas capturas nem no vídeo, devendo ser preenchidos conforme a estrutura do repositório.