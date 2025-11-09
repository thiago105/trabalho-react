import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

interface Cliente {
  id?: number;
  nomeCompleto: string;
  cpf: string;
  dataNascimento: string;
  email: string;
  telefone: string;
  logradouro: string;
  numero: string;
  complemento?: string;
  bairro: string;
  cidade: string;
  estado: string;
}

export default function GerenciarClientes() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [cliente, setCliente] = useState<Cliente>({
    nomeCompleto: "",
    cpf: "",
    dataNascimento: "",
    email: "",
    telefone: "",
    logradouro: "",
    numero: "",
    complemento: "",
    bairro: "",
    cidade: "",
    estado: "",
  });

  // Se for edição, buscar dados do cliente
  useEffect(() => {
    if (id && id !== "novo") {
      fetch(`http://localhost:3001/clientes/${id}`)
        .then(res => res.json())
        .then(data => setCliente(data))
        .catch(err => console.error("Erro ao carregar cliente:", err));
    }
  }, [id]);

  // Atualizar valores dos inputs
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCliente({ ...cliente, [name]: value });
  };

  // Enviar formulário (Create ou Update)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const metodo = id && id !== "novo" ? "PUT" : "POST";
    const url = id && id !== "novo"
      ? `http://localhost:3001/clientes/${id}`
      : `http://localhost:3001/clientes`;

    fetch(url, {
      method: metodo,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cliente),
    })
      .then(() => {
        alert("Cliente salvo com sucesso!");
        navigate("/clientes");
      })
      .catch(err => alert("Erro ao salvar cliente: " + err));
  };

  return (
    <div className="container mt-4">
      <h2>{id && id !== "novo" ? "Editar Cliente" : "Cadastrar Novo Cliente"}</h2>

      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label">Nome Completo</label>
            <input
              type="text"
              name="nomeCompleto"
              value={cliente.nomeCompleto}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="col-md-3 mb-3">
            <label className="form-label">CPF</label>
            <input
              type="text"
              name="cpf"
              value={cliente.cpf}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="col-md-3 mb-3">
            <label className="form-label">Data de Nascimento</label>
            <input
              type="date"
              name="dataNascimento"
              value={cliente.dataNascimento}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">E-mail</label>
            <input
              type="email"
              name="email"
              value={cliente.email}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="col-md-3 mb-3">
            <label className="form-label">Telefone</label>
            <input
              type="text"
              name="telefone"
              value={cliente.telefone}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="col-md-3 mb-3">
            <label className="form-label">Estado</label>
            <input
              type="text"
              name="estado"
              value={cliente.estado}
              onChange={handleChange}
              className="form-control"
              maxLength={2}
              required
            />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Cidade</label>
            <input
              type="text"
              name="cidade"
              value={cliente.cidade}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Bairro</label>
            <input
              type="text"
              name="bairro"
              value={cliente.bairro}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Logradouro</label>
            <input
              type="text"
              name="logradouro"
              value={cliente.logradouro}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="col-md-3 mb-3">
            <label className="form-label">Número</label>
            <input
              type="text"
              name="numero"
              value={cliente.numero}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="col-md-3 mb-3">
            <label className="form-label">Complemento</label>
            <input
              type="text"
              name="complemento"
              value={cliente.complemento}
              onChange={handleChange}
              className="form-control"
            />
          </div>
        </div>

        <button type="submit" className="btn btn-success">Salvar</button>
        <button type="button" className="btn btn-secondary ms-2" onClick={() => navigate("/clientes")}>
          Cancelar
        </button>
      </form>
    </div>
  );
}
