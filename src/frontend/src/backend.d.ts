import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export type Time = bigint;
export interface Service {
    id: bigint;
    title: string;
    description: string;
    iconName: string;
}
export interface AboutInfo {
    bio: string;
    yearsExperience: bigint;
    cvUrl?: ExternalBlob;
}
export interface Project {
    id: bigint;
    title: string;
    featured: boolean;
    description: string;
    coverImage?: ExternalBlob;
    category: string;
}
export interface Inquiry {
    id: bigint;
    projectType: string;
    name: string;
    email: string;
    message: string;
    timestamp: Time;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addService(title: string, description: string, iconName: string): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createProject(title: string, category: string, description: string, featured: boolean, coverImage: ExternalBlob | null): Promise<bigint>;
    deleteProject(id: bigint): Promise<void>;
    deleteService(id: bigint): Promise<void>;
    getAboutInfo(): Promise<AboutInfo>;
    getAllInquiries(): Promise<Array<Inquiry>>;
    getAllProjects(): Promise<Array<Project>>;
    getAllServices(): Promise<Array<Service>>;
    getCallerUserRole(): Promise<UserRole>;
    getFeaturedProjects(): Promise<Array<Project>>;
    isCallerAdmin(): Promise<boolean>;
    submitInquiry(name: string, email: string, projectType: string, message: string): Promise<void>;
    updateAboutInfo(bio: string, cvUrl: ExternalBlob | null, yearsExperience: bigint): Promise<void>;
    updateProject(id: bigint, title: string, category: string, description: string, featured: boolean, coverImage: ExternalBlob | null): Promise<void>;
    updateService(id: bigint, title: string, description: string, iconName: string): Promise<void>;
}
