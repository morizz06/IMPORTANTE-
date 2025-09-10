import { useEffect, useState } from "react";
import "./CrudDisciplinas.css";

const API = "http://localhost:4000/api/disciplinas";

export default function CrudDisciplinas() {
  const [lista, setLista] = useState([]);
  const [form, setForm] = useState({
    id: null,
    nome: "",
  });

  const emEdicao = form.id !== null;

  // Carregar lista inicial da API
  useEffect(() => {
    async function carregarDisciplinas() {
      const res = await fetch(API);
      const dados = await res.json();
      setLista(dados || []);
    }
    carregarDisciplinas();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function limparForm() {
    setForm({ id: null, nome: "", idade: "" });
  }

  async function criardisciplina() {
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: form.nome,
        idade: Number(form.idade),
      }),
    });
    const novo = await res.json();
    setLista((antiga) => [novo, ...antiga]);
    limparForm();
  }

  async function atualizardisciplina() {
    const res = await fetch(`${API}/${form.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: form.nome,
        idade: Number(form.idade),
      }),
    });
    const atualizado = await res.json();

    setLista((itens) =>
      itens.map((d) => (d.id === atualizado.id ? atualizado : d))
    );
    limparForm();
  }

  async function removerdisciplina(id) {
    const confirmar = window.confirm("Tem certeza que deseja remover está disciplina?");
    if (!confirmar) return;

    await fetch(`${API}/${id}`, { method: "DELETE" });
    setLista((itens) => itens.filter((d) => d.id !== id));
  }

  function iniciarEdicao(disciplina) {
    setForm(disciplina);
  }
  
  function onSubmit(e) {
    e.preventDefault();
    if (emEdicao) atualizardisciplina();
    else criardisciplina();
  }

  return (
    <div className="card crud">
      <h2 className="crud__title">Gestão de Disciplinas</h2>
      <p className="crud__subtitle">CRUD simples de Disciplinas consumindo API.</p>

      {/* FORMULÁRIO */}
      <form onSubmit={onSubmit} className="crud__form">
        <div className="form-row">
          <div className="form-field">
            <label className="label">Nome</label>
            <input
              className="input"
              type="text"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              placeholder="Ex.: Maria Oliveira"
            />
          </div>
        </div>
        <div className="actions">
          <button type="submit" className="btn btn-primary">
            {emEdicao ? "Atualizar" : "Adicionar"}
          </button>
          <button type="button" onClick={limparForm} className="btn btn-ghost">
            Limpar
          </button>
        </div>
      </form>

      {/* LISTA */}
      <table className="table">
        <thead>
          <tr>
            <th className="th">Nome</th>
            <th className="th">Ações</th>
          </tr>
        </thead>
        <tbody>
          {lista.length === 0 ? (
            <tr>
              <td className="td" colSpan={2}>— Nenhum disciplina cadastrado —</td>
            </tr>
          ) : (
            lista.map((d) => (
              <tr key={d.id}>
                <td className="td">{d.nome}</td>
                <td className="td">{d.idade}</td>
                <td className="td">
                  <div className="row-actions">
                    <button className="btn btn-small" onClick={() => iniciarEdicao(d)}>Editar</button>
                    <button className="btn btn-small" onClick={() => removerdisciplina(d.id)}>Remover</button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
