import { useParams } from "react-router-dom";
import { useRepo } from "../hooks/useRepositories";

export function RepositoryDetail() {
    const { name } = useParams()
    const repo = useRepo(name as string) as any;
    return (
        <section>
            <h3>{repo.name}</h3>
            <p>descricao: {repo.description}</p>
        </section>
    )
}