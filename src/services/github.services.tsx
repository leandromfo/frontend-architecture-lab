import { githubApis } from "../config/http";

export function getRepository() {
    return githubApis.get(`users/leandromfo/repos`)
}

export function getRepo(name: string) {
    return githubApis.get(`repos/leandromfo/${name}`)
}
