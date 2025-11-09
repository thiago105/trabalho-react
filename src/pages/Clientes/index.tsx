import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface Cliente {
  id: number;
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

export function Clientes() {
  const [clientes, setClientes] = useState<Cliente[]>([]);

  // Carregar lista de clientes
  useEffect(() => {
    fetch("http://localhost:3001/clientes")
      .then(res => res.json())
      .then(data => setClientes(data))
      .catch(err => console.error("Erro ao carregar clientes:", err));
  }, []);

  // Excluir cliente
  const excluirCliente = (id: number) => {
    if (window.confirm("Deseja realmente excluir este cliente?")) {
      fetch(`http://localhost:3001/clientes/${id}`, { method: "DELETE" })
        .then(() => setClientes(clientes.filter(c => c.id !== id)));
    }
  };

  return (
    <div className="container mt-4">
      <h2>Lista de Clientes</h2>
      <Link to="/clientes/novo" className="btn btn-primary mb-3">Novo Cliente</Link>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Nome</th>
            <th>CPF</th>
            <th>Email</th>
            <th>Cidade</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {clientes.map(cliente => (
            <tr key={cliente.id}>
              <td>{cliente.nomeCompleto}</td>
              <td>{cliente.cpf}</td>
              <td>{cliente.email}</td>
              <td>{cliente.cidade}</td>
              <td>
                <Link to={`/clientes/${cliente.id}`} className="btn btn-warning btn-sm me-2">Editar</Link>
                <button onClick={() => excluirCliente(cliente.id)} className="btn btn-danger btn-sm">Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
