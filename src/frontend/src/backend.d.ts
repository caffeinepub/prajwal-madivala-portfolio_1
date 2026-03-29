import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Service {
    name: string;
    priceUSD_max: bigint;
    priceUSD_min: bigint;
    priceINR_max: bigint;
    priceINR_min: bigint;
}
export type Time = bigint;
export interface Project {
    title: string;
    tags: Array<string>;
    description: string;
    category: string;
}
export interface ContactSubmission {
    subject: string;
    name: string;
    email: string;
    message: string;
    timestamp: Time;
}
export interface Review {
    projectType: string;
    clientName: string;
    reviewText: string;
    company: string;
    rating: bigint;
}
export interface backendInterface {
    getAllSubmissions(): Promise<Array<ContactSubmission>>;
    getClientReviews(): Promise<Array<Review>>;
    getPortfolioProjects(): Promise<Array<Project>>;
    getPricing(): Promise<Array<Service>>;
    submitContact(form: ContactSubmission): Promise<bigint>;
}
