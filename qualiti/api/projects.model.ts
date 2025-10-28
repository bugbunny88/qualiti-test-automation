export type Project = {
    id: number;
    name: string;
    description: string;
    company_id: number;
    created: string;
    modified: string;
    archive: boolean;
    labels: string[];
    permissions?: any;
}

export type CreateProjectInput = {
    name: string;
    description: string;
    company_id: number;
    docs_url: string;
    marketing_url: string;
    is_enabled: boolean;
}

export type UpdateProjectInput = {
    id: number;
    name?: string;
    description?: string;
    labels?: string[];
    archive?: boolean;
}

export type GetProjectsQueryParams = {
    company_id?: number;
    archive?: boolean;
    page?: number;
    limit?: number;
    sort_by?: string;
    sort_direction?: 'asc' | 'desc';
}
