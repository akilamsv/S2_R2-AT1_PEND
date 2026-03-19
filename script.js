let inputTarefa = document.querySelector("#inputTarefa");
let btnAdicionar = document.querySelector("#btnAdicionar");
let mensagem = document.querySelector("#mensagem");
let listaTarefas = document.querySelector("#listaTarefas");

btnAdicionar.addEventListener("click", () => {
    let texto = inputTarefa.value;

    if (texto.trim() === "") {
        mensagem.innerText = "Tarefa vazia!";
        mensagem.className = "fw-bold text-danger";
    } else {

        let novaLi = document.createElement("li");
        novaLi.className = "list-group-item d-flex justify-content-between align-items-center";

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "form-check-input me-2"; 

        let spanTexto = document.createElement("span");
        spanTexto.innerText = texto;
        spanTexto.className = "flex-grow-1"; 

        let btnRemover = document.createElement("button");
        btnRemover.innerText = "Remover";
        btnRemover.className = "btn btn-danger btn-sm";

        checkbox.addEventListener("change", () => {
            if (checkbox.checked) {
                spanTexto.style.textDecoration = "line-through";
                novaLi.classList.add("list-group-item-light");
                mensagem.innerText = "Tarefa concluída!";
            } else {
                spanTexto.style.textDecoration = "none";
                novaLi.classList.remove("list-group-item-light");
                mensagem.innerText = "Tarefa reaberta!";
            }
        });

        btnRemover.addEventListener("click", () => {
            novaLi.remove();
            mensagem.innerText = "Tarefa removida!";
        });

        novaLi.appendChild(checkbox);   
        novaLi.appendChild(spanTexto);  
        novaLi.appendChild(btnRemover);

        listaTarefas.appendChild(novaLi);

        inputTarefa.value = "";
        mensagem.innerText = "Tarefa adicionada!";
        mensagem.className = "fw-bold text-success";
    }
});