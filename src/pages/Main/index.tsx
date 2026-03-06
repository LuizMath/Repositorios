import React, {
  useState,
  useCallback,
  type ChangeEvent,
  type SyntheticEvent,
  useEffect,
  useRef,
} from "react";
import { Container, Form, SubmitButton, List, DeleteButton } from "./styles";
import { FaBars, FaGithub, FaPlus, FaSpinner, FaTrash } from "react-icons/fa";
import api from "../../services/api";
import { Link } from "react-router";

const Main = () => {
  const [newRepo, setNewRepo] = useState<string>("");
  const [repositorios, setRepositorios] = useState<{ name: string }[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [alert, setAlert] = useState<boolean | null>(null);
  const firstRender = useRef<boolean>(true);
  useEffect(() => {
    const repoStorage = localStorage.getItem("repos");
    if (repoStorage) {
      setRepositorios(JSON.parse(repoStorage));
    }
  }, []);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    localStorage.setItem("repos", JSON.stringify(repositorios));
  }, [repositorios]);
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setNewRepo(e.target.value);
    setAlert(null);
  };
  const handleSubmit = useCallback(
    (e: SyntheticEvent<HTMLFormElement>) => {
      e.preventDefault();
      const submit = async () => {
        setLoading(true);
        try {
          if (!newRepo) {
            throw new Error("Você precisa indicar um repositório!");
          }
          const response = await api.get(`repos/${newRepo}`);
          const data = {
            name: response.data.full_name,
          };
          const hasRepo = repositorios.find((repo) => repo.name === newRepo);
          if (hasRepo) {
            throw new Error("Repositório Duplicado!");
          }
          setRepositorios([...repositorios, data]);
          setNewRepo("");
        } catch (error: unknown) {
          setAlert(true);
          console.error(error);
        } finally {
          setLoading(false);
        }
      };
      submit();
    },
    [newRepo, repositorios],
  );
  const handleDelete = useCallback(
    (repo: string) => {
      const find = repositorios.filter((r) => r.name !== repo);
      setRepositorios(find);
    },
    [repositorios],
  );
  return (
    <Container>
      <h1>
        <FaGithub size={25} />
        Meus Repositórios
      </h1>
      <Form onSubmit={handleSubmit} error={alert as boolean}>
        <input
          type="text"
          placeholder="Adicionar Repositórios"
          value={newRepo}
          onChange={handleInputChange}
        />
        <SubmitButton loading={loading ? true : false}>
          {loading ? (
            <FaSpinner color="#fff" size={14} />
          ) : (
            <FaPlus color="#fff" size={14} />
          )}
        </SubmitButton>
      </Form>
      <List>
        {repositorios.map((repo) => (
          <li key={repo.name}>
            <span>
              <DeleteButton onClick={() => handleDelete(repo.name)}>
                <FaTrash size={14} />
              </DeleteButton>
              {repo.name}
            </span>
            <Link to={`/repositorio/${encodeURIComponent(repo.name)}`}>
              <FaBars size={20} />
            </Link>
          </li>
        ))}
      </List>
    </Container>
  );
};

export default Main;
