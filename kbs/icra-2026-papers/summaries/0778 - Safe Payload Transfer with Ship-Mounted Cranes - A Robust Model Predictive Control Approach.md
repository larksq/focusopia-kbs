---
doc_type: short
full_text: sources/0778 - Safe Payload Transfer with Ship-Mounted Cranes - A Robust Model Predictive Control Approach.md
---

# 0778. Safe Payload Transfer with Ship-Mounted Cranes: A Robust Model Predictive Control Approach

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Safe Payload Transfer with Ship-Mounted Cranes: A Robust Model Predictive Control Approach
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.16953v2
- PDF: https://arxiv.org/pdf/2510.16953v2

## Abstract-backed summary

Ensuring safe real-time control of ship-mounted cranes in unstructured transportation environments
requires handling multiple safety constraints while maintaining effective payload transfer
performance. Unlike traditional crane systems, ship-mounted cranes are consistently subjected to
significant external disturbances affecting underactuated crane dynamics due to the ship's dynamic
motion response to harsh sea conditions, which can lead to robustness issues. To tackle these
challenges, we propose a robust and safe model predictive control (MPC) framework and demonstrate it
on a 5-DOF crane system, where a Stewart platform simulates the external disturbances that ocean
surface motions would have on the supporting ship. The crane payload transfer operation must avoid
obstacles and accurately place the payload within a designated target area. We use a robust
zero-order control barrier function (R-ZOCBF)-based safety constraint in the nonlinear MPC to ensure
safe payload positioning, while time-varying bounding boxes are utilized for collision avoidance. We
introduce a new optimization-based online robustness parameter adaptation scheme to reduce the
conservativeness of R-ZOCBFs. Experimental trials on a crane prototype demonstrate the overall
performance of our safe control approach under significant perturbing motions of the crane base.
While our focus is on crane-facilitated transfer, the methods more generally apply to safe
robotically-assisted parts mating and parts insertion.

## Key concepts

- [[concepts/control-barrier|Control Barrier]]
- [[concepts/control-mpc|Control Mpc]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Source note

- [[sources/0778 - Safe Payload Transfer with Ship-Mounted Cranes - A Robust Model Predictive Control Approach]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ersin Das, William A. Welch, Patrick Spieler, Keenan Albee, Aurelio Noca, Jeffrey Edlund, Jonathan Becktor, Thomas Touma, Jessica Todd, Sriramya Bhamidipati, Stella Kombo, Maira Saboia, Anna Sabel, Grace Lim, Rohan Thakker, Amir Rahmani, Joel W. Burdick

