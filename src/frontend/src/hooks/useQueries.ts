import { useQuery } from "@tanstack/react-query";
import type {
  BikeSpecs,
  GalleryItem,
  RiderProfile,
  RiderStats,
} from "../backend";
import { useActor } from "./useActor";

export function useRiderProfile() {
  const { actor, isFetching } = useActor();
  return useQuery<RiderProfile>({
    queryKey: ["riderProfile"],
    queryFn: async () => {
      if (!actor)
        return {
          name: "Edward",
          bio: "A passionate rider living life at full throttle.",
          tagline: "#ReadyToRace",
        };
      return actor.getRiderProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useBikeSpecs() {
  const { actor, isFetching } = useActor();
  return useQuery<BikeSpecs>({
    queryKey: ["bikeSpecs"],
    queryFn: async () => {
      if (!actor)
        return {
          model: "KTM Duke 390",
          year: BigInt(2023),
          power: "44 HP",
          topSpeed: BigInt(167),
          engine: "373cc Single-Cylinder",
        };
      return actor.getBikeSpecs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRiderStats() {
  const { actor, isFetching } = useActor();
  return useQuery<RiderStats>({
    queryKey: ["riderStats"],
    queryFn: async () => {
      if (!actor)
        return {
          maxSpeed: BigInt(148),
          totalKm: BigInt(14850),
          totalRides: BigInt(87),
        };
      return actor.getRiderStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGallery() {
  const { actor, isFetching } = useActor();
  return useQuery<GalleryItem[]>({
    queryKey: ["gallery"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getGallery();
    },
    enabled: !!actor && !isFetching,
  });
}
