# Task Handover Procedure
**Document ID:** PROC-HND-01  
**Status:** SYNTHETIC — illustrative internal procedure for the ORBITAL simulation only.

## Trigger and Announcement
When `SAT-07` receives a distance-threshold alert while owning an observation mission (`OBS-01`), it initiates one Contract Net handover negotiation per incident. It broadcasts an `ANNOUNCE` message containing the task ID, name, priority, and preferred orbital inclination.

## Bid Eligibility and Rejections
Each peer evaluates the announcement using only its own local state. An agent rejects the request if it is currently threatened (`Alert`), lacks minimum resources (`fuel < 40%` or `battery < 35%`), or cannot cover the target inclination (`delta > 35°`). Rejections must include a clear reason.

## Scoring and Award
Eligible agents submit a `BID` scored as `0.35 * (fuel / 100) + 0.35 * (battery / 100) + 0.20 * coverage - 0.25 * workload`. Bidding closes when all peers reply or after the `4s` bounded timeout. The highest score wins (ties broken by lowest satellite ID), receiving an `AWARD` and replying with `CONFIRM`.

## No Bidder and Single Ownership
If zero eligible bids arrive before timeout, the initiator logs `NO_BIDDER` and retains the mission. When a handover completes, mission reconciliation enforces that every observation mission has exactly one active owner.
