// src/pages/CrudProdutos.jsx
import { useEffect, useState } from "react";
import "./CrudProdutos.css";

const API_PRODUTOS = "http://localhost:4000/api/produtos";


export default function CrudProdutos() {

  const [lista, setLista] = useState([]);
    const [form, setForm] = useState({
      id: null,
      nome: "",
      descricao: "",
      categoria_id:"",
      marca_id:"",
      preco:"",
      estoque:"",

    });
  
    const emEdicao = form.id !== null;
  
    useEffect(() => {
      carregarProdutos();
    }, []);
  
    async function carregarProdutos() {
      const res = await fetch(API_PRODUTOS);
      const dados = await res.json();
      setLista(dados || []);
    }
  
    function handleChange(e) {
      const { name, value } = e.target;
      setForm((f) => ({ ...f, [name]: value }));
    }
  
    function limparForm() {
      setForm({ id: null, nome: "",  descricao: "" , categoria_id:"",marca_id:"", preco:"", estoque:""});
    }
  
    async function criarProdutos() {
      const res = await fetch(API_PRODUTOS, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: form.nome,
          descricao: form.descricao,
          categoria_Id: form.categoria_id,
          marca_id: form.marca_id,
          preco: form.preco,
          estoque: form.estoque,
          

        }),
      });
  
      // algumas APIs retornam {id: X}; outras retornam o objeto completo
      const novo = await res.json();
  
      // se sua API retornar só {id}, podemos recarregar a lista
      if (!novo || !novo.id) {
        await carregarProdutos();
      } else {
        // insere na lista local para sensação de velocidade
        setLista((antiga) => [novo, ...antiga]);
      }
  
      limparForm();
    }
  
    async function atualizarProdutos() {
      const res = await fetch(`${API}/${form.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: form.nome,
          descricao: form.descricao,
          categoria_Id: form.categoria_id,
          marca_id: form.marca_id,
          preco: form.preco,
          estoque: form.estoque,
          

          
        }),
      });
  
      const atualizado = await res.json();
  
      // se a API não devolver o objeto completo, recarregue a lista
      if (!atualizado || !atualizado.id) {
        await carregarProdutos();
      } else {
        setLista((itens) =>
          itens.map((c) => (c.id === atualizado.id ? atualizado : c))
        );
      }
      limparForm();
    }
  
    async function removerProdutos(id) {
      const confirmar = window.confirm("Tem certeza que deseja remover estes Produtos?");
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
      if (emEdicao) atualizarProdutos();
      else criarProdutos();
    }
  
    return (
      <div className="card crud">
        <h2 className="crud__title">Gestão de Produtos</h2>
        <p className="crud__subtitle">CRUD simples de Produtos consumindo API.</p>
  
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

            </div>
            <div className="form-field">
              <label className="label">Descrição</label>
              <input
                className="input"
                type="text"
                name="descricao"
                value={form.descricao}
                onChange={handleChange}
                placeholder="Texto"
              />
            </div>
            <div className="form-field">
              <label className="label">Categoria</label>
              <input
                className="input"
                type="text"
                name="categoria_id"
                value={form.categoria_id}
                onChange={handleChange}
                placeholder="numero"
              />
            </div>
            <div className="form-field">
              <label className="label">Marca</label>
              <input
                className="input"
                type="text"
                name="marca_id"
                value={form.marca_id}
                onChange={handleChange}
                placeholder="3"
              />
            </div>
            <div className="form-field">
              <label className="label">Preco</label>
              <input
                className="input"
                type="text"
                name="preco"
                value={form.preco}
                onChange={handleChange}
                placeholder="1000,00"
              />
            </div>
            <div className="form-field">
              <label className="label">Estoque</label>
              <input
                className="input"
                type="text"
                name="estoque"
                value={form.estoque}
                onChange={handleChange}
                placeholder="numero"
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
              <th className="th">Slug</th>
              <th className="th">Descrição</th>
              <th className="th">Categoria</th>
              <th className="th">Marca</th>
              <th className="th">Preco</th>
              <th className="th">Estoque</th>
            </tr>
          </thead>
          <tbody>
            {lista.length === 0 ? (
              <tr>
                <td className="td" colSpan={3}>— Nenhum Produto cadastrado —</td>
              </tr>
            ) : (
              lista.map((c) => (
                <tr key={c.id}>
                  <td className="td">{c.nome}</td>
                  <td className="td">{c.slug}</td>
                  <td className="td">{c.descricao || "—"}</td>
                  <td className="td">{c.categoria_id}</td>
                  <td className="td">{c.marca_id}</td>
                  <td className="td">{c.preco}</td>
                  <td className="td">{c.estoque}</td>
                  <td className="td">
                    <div className="row-actions">
                      <button className="btn btn-small" onClick={() => iniciarEdicao(c)}>Editar</button>
                      <button className="btn btn-small" onClick={() => removerProdutos(c.id)}>Remover</button>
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
  
