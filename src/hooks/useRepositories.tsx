import { useState, useEffect } from "react"
import { getRepo, getRepository } from "../services/github.services"

export function useRepositories() {
    const [repositories, setRepositories] = useState([])

    useEffect(() => {
        getRepository().then(({ data }) => {
            setRepositories(data)
        })
    }, [])

    return repositories
}

export function useRepo(name: string) {
    const [repo, setRepo] = useState([])

    useEffect(() => {
        getRepo(name).then(({ data }) => {
            setRepo(data)
        })
    }, [name])

    return repo
}