# Collision Response Procedure
**Document ID:** PROC-COL-01  
**Status:** SYNTHETIC — illustrative internal procedure for the ORBITAL simulation only.

## Detection Threshold
Conjunction screening scans all 12 satellites against all 6 synthetic debris objects over a 30-second look-ahead window in 0.25-second steps. An alert is raised whenever predicted minimum separation falls at or below the `0.25 u` distance threshold.

## Candidate Avoidance Manoeuvres
After task handover is awarded, the threatened satellite proposes simplified, simulated circular-orbit changes: `MN-01` (`+0.12 u`, fuel cost `6%`), `MN-02` (`-0.28 u`, fuel cost `10%`), `MN-03` (`+0.34 u`, fuel cost `14%`), and `MN-04` (`-0.40 u`, fuel cost `12%`).

## Validator Checks
The deterministic onboard validator checks every candidate against all 6 debris objects and all 11 other satellites over the 30-second look-ahead window, plus the minimum fuel reserve (`20%` remaining after burn) and minimum orbit radius floor (`1.75 u`). Agents cannot override a validator verdict.

## Partition Margin and Execution
During a communication partition, unreachable satellites are predicted from their last-known circular orbit parameters. The required clearance margin grows by `+0.001 u` per second of peer data age, up to a `60s` maximum age limit beyond which approval is withheld as stale data. Only the lowest-cost approved manoeuvre is applied and deducted from fuel. If no candidate passes, the system records `No safe manoeuvre` and leaves the orbit unchanged.
