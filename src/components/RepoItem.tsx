import { Link } from "react-router-dom";

export function RepoItem({ repo }: any) {
    return (
        <div>
            <h3>{repo.name}</h3>
            <p>
                <Link to={`${repo.name}`}>Ver detalhes</Link>
            </p>
        </div>
    )
}