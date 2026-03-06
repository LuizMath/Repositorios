import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import {
  Container,
  Owner,
  Loading,
  BackButton,
  IssuesList,
  PageActions,
  FilterList,
} from "./styles";
import api from "../../services/api";
import { FaArrowLeft } from "react-icons/fa";

const Repositorio = () => {
  const { repositorio } = useParams();
  const [repositorioUnico, setRepositorioUnico] = useState({});
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState<number>(1);
  const [filterIndex, setFilterIndex] = useState<number>(0);
  const [filters, setFilters] = useState([
    { state: "all", label: "Todas", active: true },
    { state: "open", label: "Abertas", active: false },
    { state: "closed", label: "Fechadas", active: false },
  ]);
  useEffect(() => {
    const load = async () => {
      const [repositorioData, issuesData] = await Promise.all([
        api.get(`/repos/${repositorio}`),
        api.get(`/repos/${repositorio}/issues`, {
          params: {
            state: "open",
            per_page: 5,
          },
        }),
      ]);
      setRepositorioUnico(repositorioData.data);
      setIssues(issuesData.data);
      setLoading(false);
    };
    load();
  }, [repositorio]);

  useEffect(() => {
    const loadIssue = async () => {
      const response = await api.get(`/repos/${repositorio}/issues`, {
        params: {
          state: filters[filterIndex].state,
          per_page: 5,
          page,
        },
      });
      setIssues(response.data);
    };
    loadIssue();
  }, [repositorio, page, filters, filterIndex]);

  const handlePage = (action: "next" | "back") => {
    setPage(action === "back" ? page - 1 : page + 1);
  };
  const handleFilter = (index: number) => {
    setFilterIndex(index);
  };

  if (loading) {
    return (
      <Loading>
        <h1>Carregando...</h1>
      </Loading>
    );
  }

  return (
    <Container>
      <BackButton to="/">
        <FaArrowLeft color="#000" size={35} />
      </BackButton>
      <Owner>
        <img
          src={repositorioUnico.owner.avatar_url}
          alt={repositorioUnico.owner.login}
        />
        <h1>{repositorioUnico.name}</h1>
        <p>{repositorioUnico.description}</p>
      </Owner>
      <FilterList active={filterIndex}>
        {filters.map((filter, i) => (
          <button
            type="button"
            key={filter.label}
            onClick={() => handleFilter(i)}
          >
            {filter.label}
          </button>
        ))}
      </FilterList>
      <IssuesList>
        {issues.map((issue) => (
          <li key={issue.id}>
            <img src={issue.user.avatar_url} alt={issue.user.login} />
            <div>
              <strong>
                <a href={issue.html_url}>{issue.title}</a>
                {issue.labels.map((label) => (
                  <span key={label.id}>{label.name}</span>
                ))}
              </strong>
              <p>{issue.user.login}</p>
            </div>
          </li>
        ))}
      </IssuesList>
      <PageActions>
        <button
          type="button"
          onClick={() => handlePage("back")}
          disabled={page < 2}
        >
          Voltar
        </button>
        <button type="button" onClick={() => handlePage("next")}>
          Próxima
        </button>
      </PageActions>
    </Container>
  );
};

export default Repositorio;
