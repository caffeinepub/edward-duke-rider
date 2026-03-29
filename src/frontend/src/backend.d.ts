import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BikeSpecs {
    model: string;
    year: bigint;
    power: string;
    topSpeed: bigint;
    engine: string;
}
export interface GalleryItem {
    title: string;
    description: string;
    location: string;
}
export interface RiderProfile {
    bio: string;
    tagline: string;
    name: string;
}
export interface RiderStats {
    maxSpeed: bigint;
    totalKm: bigint;
    totalRides: bigint;
}
export interface backendInterface {
    getBikeSpecs(): Promise<BikeSpecs>;
    getGallery(): Promise<Array<GalleryItem>>;
    getRiderProfile(): Promise<RiderProfile>;
    getRiderStats(): Promise<RiderStats>;
}
