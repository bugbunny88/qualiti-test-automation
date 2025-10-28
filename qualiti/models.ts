export type Credential = {
    role: string
    username: string
    password: string
}

export type Folder = {
    id: number
    profile_id: number
    project_id: number
    name: string
    created: string | null
    starting_urls: string[]
    description: string
    relevant_docs_urls: string[] | null
    test_recommendation_status: string | null
    test_recommendation_message: string | null
    test_recommendation_trace_url: string | null
}

export type Test = {
    id: number
    project_id: number
    title: string
    description: string
    last_test_ran: string | null
    generation_source: string
    generation_status: string
    status: string | null
    is_locked: boolean
    created: string
    modified: string
    self_heals: number
    archive: boolean
    skip: boolean
    new: boolean
    check_url_per_step: boolean
    use_cached_code: boolean
    traffic: string | null
    metrics: any[]
    user_flow_text: string
    user_flow_from_url: string
    is_llm_user_flow: boolean | null
}
