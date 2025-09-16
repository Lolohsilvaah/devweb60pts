import { useEffect, useState } from "react";
import "./CrudMarcas.css";

const API = "http://localhost:4000/api/marcas";

export default function CrudMarcas() {
  const [lista, setLista] = useState([]);
  const [form, setForm] = useState({
    id: null,
    nome: "",
    criado: "",
  });

  const emEdicao = form.id !== null;

  useEffect(() => {
    carregarMarcas();
  }, []);

  async function carregarMarcas() {
    const res = await fetch(API);
    const dados = await res.json();
    setLista(dados || []);
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function limparForm() {
    setForm({ id: null, nome: "", criado: "" });
  }

  async function criarMarcas() {
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: form.nome,
        criado: form.criado,
      }),
    });

    // algumas APIs retornam {id: X}; outras retornam o objeto completo
    const novo = await res.json();

    // se sua API retornar só {id}, podemos recarregar a lista
    if (!novo || !novo.id) {
      await carregarCategorias();
    } else {
      // insere na lista local para sensação de velocidade
      setLista((antiga) => [novo, ...antiga]);
    }

    limparForm();
  }

  async function atualizarMarcas() {
    const res = await fetch(`${API}/${form.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: form.nome,
        criado: form.criado,
      }),
    });

    const atualizado = await res.json();

    // se a API não devolver o objeto completo, recarregue a lista
    if (!atualizado || !atualizado.id) {
      await carregarMarcas();
    } else {
      setLista((itens) =>
        itens.map((c) => (c.id === atualizado.id ? atualizado : c))
      );
    }
    limparForm();
  }

  async function removerMarcas(id) {
    const confirmar = window.confirm("Tem certeza que deseja remover esta marca?");
    if (!confirmar) return;

    await fetch(`${API}/${id}`, { method: "DELETE" });
    setLista((itens) => itens.filter((c) => c.id !== id));
  }

  function iniciarEdicao(cat) {
    setForm(cat);
  }

  function onSubmit(e) {
    e.preventDefault();
    if (!form.nome.trim()) {
      alert("Nome é obrigatório.");
      return;
    }
    if (emEdicao) atualizarMarcas();
    else criarMarcas();
  }

  return (
    <div className="card crud">
      <h2 className="crud__title">Gestão de Marcas</h2>
      <p className="crud__subtitle">CRUD simples de Categorias consumindo API.</p>

      {/* FORMULÁRIO */}
      <form onSubmit={onSubmit} className="crud__form">
        <div className="form-row">
          <div className="form-field">
            <label className="label">Nome *</label>
            <input
              className="input"
              type="text"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              placeholder="Ex.: Monitores"
            />
          </div>

          <div className="form-field">
            <label className="label">Criado</label>
            <input
              className="input"
              type="text"
              name="criado"
              value={form.descricao}
              onChange={handleChange}
              placeholder="tempo"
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
            <th className="th">Criado</th>
            <th className="th">Ações</th>
          </tr>
        </thead>
        <tbody>
          {lista.length === 0 ? (
            <tr>
              <td className="td" colSpan={3}>— Nenhuma Marca cadastrada —</td>
            </tr>
          ) : (
            lista.map((c) => (
              <tr key={c.id}>
                <td className="td">{c.nome}</td>
                <td className="td">{c.descricao || "—"}</td>
                <td className="td">
                  <div className="row-actions">
                    <button className="btn btn-small" onClick={() => iniciarEdicao(c)}>Editar</button>
                    <button className="btn btn-small" onClick={() => removerMarcas(c.id)}>Remover</button>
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

