import * as dotenv from 'dotenv';

dotenv.config();

interface QualitiConfig {
    email: string;
    password: string;
    apiBaseUrl: string;
    companyId: number;
    projectId: number;
    userId: number;
    userProfile: number;
}

function getEnvironmentCredentials(): QualitiConfig {
    const project = process.env.ENVIRONMENT?.toLowerCase() || 'staging';

    if (project === 'prod' || project === 'production') {
        return {
            email: process.env.QUALITI_PROD_EMAIL!,
            password: process.env.QUALITI_PROD_PASSWORD!,
            apiBaseUrl: 'https://api.qualiti.ai',
            companyId: 1, // TODO: change this
            projectId: 2, // TODO: change this
            userId: 1, // TODO: change this
            userProfile: 123 // TODO: change this
        };
    }

    // Default to staging credentials
    return {
        email: process.env.QUALITI_STAGING_EMAIL!,
        password: process.env.QUALITI_STAGING_PASSWORD!,
        apiBaseUrl: 'https://app.qualiti-staging.com',
        companyId: 773,
        projectId: 3381,
        userId: 664,
        userProfile: 11 // Orange Admin
    };
}

export const qualitiConfig = getEnvironmentCredentials();
