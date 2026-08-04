import { RepoItem } from "../../components/RepoItem"
import { useRepositories } from "../../hooks/useRepositories"
import styles from './Repositories.module.css'

export function Repositories() {
    const repositories = useRepositories()

    return (
        <section className={styles.repositoriesContainer}>
            <h1>Repositories</h1>

            {repositories.map((repo: any) => (<RepoItem repo={repo} />))}
            
        </section>
    )
}