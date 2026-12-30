# Communication Loss and Recovery Procedure
**Document ID:** PROC-COM-01  
**Status:** SYNTHETIC — illustrative internal procedure for the ORBITAL simulation only.

## Message Bus Partition
All agent messages pass through the message bus. When disconnected, the constellation splits into Group A (`SAT-01`–`SAT-06`) and Group B (`SAT-07`–`SAT-12`). Cross-group messages and heartbeats are blocked; agents keep only the last-known state and timestamp received from each unreachable peer.

## Heartbeats and Lease Expiry
Agents broadcast heartbeats every `1s` to refresh peer state timestamps and renew ownership leases (`4s` duration). During a partition, cross-group leases stop renewing and expire once `simTime` reaches `leaseExpiresAt`.

## Provisional Claim and Conflict
When an owner is unreachable past lease expiry, the lowest-ID healthy eligible satellite in the other group may issue a `PROVISIONAL_CLAIM` with an incremented version number. A `CONFLICT` message is logged because the mission is temporarily owned by both groups.

## Reconnect Reconciliation
When communication is restored, conflicts resolve deterministically. A reachable, healthy original owner (`Nominal`, `fuel >= 40%`, `battery >= 35%`) retains the task. Otherwise the claimant with the highest version wins, breaking ties by lowest satellite ID. The winning record advances its version, clears provisional claims, renews the lease, and logs `RECONCILED`.
