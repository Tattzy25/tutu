// Permanent modular service aggregator.
// All domain logic is located in ./services/<domain>/*.service.ts
// This file intentionally contains ONLY exports so it stays trivial and stable.
export * from "./services/users/user.service"
export * from "./services/artists/artist.service"
export * from "./services/designs/design.service"
export * from "./services/comments/comment.service"
export * from "./services/likes/like.service"
export * from "./services/subscriptions/subscription.service"

// To add a new domain service: create services/<domain>/<domain>.service.ts and export it here.
// (Intentionally empty aside from exports above.)

