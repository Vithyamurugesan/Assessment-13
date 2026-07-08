import * as dotenv from "dotenv";

export const getEnv = () => {
    const env = process.env.ENV || 'qa';
    dotenv.config({
        override: true,
        path: `ENV/.env.${env}`
    });
};