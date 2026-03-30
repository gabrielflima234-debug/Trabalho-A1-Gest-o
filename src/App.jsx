import { useState, useEffect } from 'react'

function App() {
  // 1. ESTADOS
  const [produtos, setProdutos] = useState(() => {
    const dadosSalvos = localStorage.getItem('meus_produtos_a1')
    return dadosSalvos ? JSON.parse(dadosSalvos) : []
  })
  
  const [filtro, setFiltro] = useState('')
  const [ordem, setOrdem] = useState('crescente')
  const [editandoId, setEditandoId] = useState(null) // Novo estado para saber se estamos editando

  const [novoProduto, setNovoProduto] = useState({
    nome: '', categoria: '', preco: '', quantidade: '', descricao: '', imagem: '', status: 'Ativo'
  })

  // 2. SALVAR NO LOCALSTORAGE
  useEffect(() => {
    localStorage.setItem('meus_produtos_a1', JSON.stringify(produtos))
  }, [produtos])

  // 3. FUNÇÕES DE LÓGICA
  const manipularMudanca = (e) => {
    const { name, value } = e.target
    setNovoProduto({ ...novoProduto, [name]: value })
  }

  const salvarProduto = (e) => {
    e.preventDefault()
    
    // Validação (Requisito 3.1)
    if (!novoProduto.nome || !novoProduto.preco || !novoProduto.quantidade) {
      alert("Por favor, preencha Nome, Preço e Quantidade!")
      return
    }

    if (editandoId) {
      // EDITAR (Requisito 2.2)
      setProdutos(produtos.map(p => p.id === editandoId ? { ...novoProduto, id: editandoId } : p))
      setEditandoId(null)
    } else {
      // ADICIONAR (Requisito 2.1)
      setProdutos([...produtos, { ...novoProduto, id: Date.now() }])
    }

    // Limpar formulário
    setNovoProduto({ nome: '', categoria: '', preco: '', quantidade: '', descricao: '', imagem: '', status: 'Ativo' })
  }

  const prepararEdicao = (produto) => {
    setNovoProduto(produto)
    setEditandoId(produto.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const excluirProduto = (id) => {
    if (window.confirm("Tem certeza que deseja excluir este produto?")) {
      setProdutos(produtos.filter(p => p.id !== id))
    }
  }

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>Gestão de Estoque - Trabalho A1</h1>
      
      {/* FORMULÁRIO */}
      <section style={{ background: '#f4f7f6', padding: '20px', borderRadius: '12px', border: '1px solid #ddd' }}>
        <h2>{editandoId ? "📝 Editando Produto" : "➕ Novo Produto"}</h2>
        <form onSubmit={salvarProduto} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <input name="nome" placeholder="Nome do Produto " value={novoProduto.nome} onChange={manipularMudanca} style={{ padding: '10px' }} />
          <input name="categoria" placeholder="Categoria" value={novoProduto.categoria} onChange={manipularMudanca} style={{ padding: '10px' }} />
          <input name="preco" type="number" placeholder="Preço " value={novoProduto.preco} onChange={manipularMudanca} style={{ padding: '10px' }} />
          <input name="quantidade" type="number" placeholder="Quantidade " value={novoProduto.quantidade} onChange={manipularMudanca} style={{ padding: '10px' }} />
          <input name="imagem" placeholder="URL da Imagem" value={novoProduto.imagem} onChange={manipularMudanca} style={{ padding: '10px', gridColumn: 'span 2' }} />
          <textarea name="descricao" placeholder="Descrição curta" value={novoProduto.descricao} onChange={manipularMudanca} style={{ padding: '10px', gridColumn: 'span 2' }} />
          
          <select name="status" value={novoProduto.status} onChange={manipularMudanca} style={{ padding: '10px' }}>
            <option value="Ativo">Ativo</option>
            <option value="Inativo">Inativo</option>
          </select>

          <button type="submit" style={{ padding: '12px', background: editandoId ? '#f39c12' : '#27ae60', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
            {editandoId ? "SALVAR ALTERAÇÕES" : "CADASTRAR PRODUTO"}
          </button>
        </form>
      </section>

      <hr style={{ margin: '40px 0' }} />

      {/* LISTA E FILTROS */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
          <h2>Meus Produtos</h2>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input 
              placeholder="🔍 Filtrar categoria..." 
              value={filtro}
              onChange={(e) => setFiltro(e.target.value)}
              style={{ padding: '8px', borderRadius: '5px', border: '1px solid #ccc' }}
            />
            <select onChange={(e) => setOrdem(e.target.value)} style={{ padding: '8px', borderRadius: '5px' }}>
              <option value="crescente">Menor Preço</option>
              <option value="decrescente">Maior Preço</option>
            </select>
          </div>
        </div>

        {/* LISTAGEM RESPONSIVA (Requisito Layout) */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
          {produtos
            .filter(p => p.categoria.toLowerCase().includes(filtro.toLowerCase()))
            .sort((a, b) => ordem === 'crescente' ? a.preco - b.preco : b.preco - a.preco)
            .map((produto) => (
              <div key={produto.id} style={{ border: '1px solid #eee', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column' }}>
                <img 
                  src={produto.imagem || 'https://via.placeholder.com/300x200?text=Sem+Imagem'} 
                  alt={produto.nome} 
                  style={{ width: '100%', height: '180px', objectFit: 'cover' }} 
                />
                <div style={{ padding: '15px', flex: 1 }}>
                  <span style={{ fontSize: '12px', color: '#999', textTransform: 'uppercase' }}>{produto.categoria}</span>
                  <h3 style={{ margin: '5px 0' }}>{produto.nome}</h3>
                  <p style={{ color: '#27ae60', fontWeight: 'bold', fontSize: '18px' }}>R$ {produto.preco}</p>
                  <p style={{ fontSize: '14px', color: '#666' }}>Estoque: {produto.quantidade} un.</p>
                </div>
                
                <div style={{ display: 'flex', padding: '10px', gap: '5px', background: '#f9f9f9' }}>
                  <button onClick={() => prepararEdicao(produto)} style={{ flex: 1, padding: '8px', background: '#3498db', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Editar</button>
                  <button onClick={() => excluirProduto(produto.id)} style={{ flex: 1, padding: '8px', background: '#e74c3c', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Excluir</button>
                </div>
              </div>
            ))}
        </div>
      </section>
    </div>
  )
}

export default App