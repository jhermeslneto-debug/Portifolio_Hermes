import CardProjeto from '../CardProjeto/CardProjeto.jsx'

function ListaProjetos({ projetos }) {
  return (
    <div className="grade-cartoes">
      {projetos.map((projeto) => (
        <CardProjeto
          key={projeto.id}
          titulo={projeto.titulo}
          descricao={projeto.descricao}
          tecnologias={projeto.tecnologias}
        />
      ))}
    </div>
  )
}

export default ListaProjetos