---
doc_type: short
full_text: sources/0553 - Multi-Quadruped Cooperative Object Transport - Learning Decentralized Pinch-Lift-Move.md
---

# 0553. Multi-Quadruped Cooperative Object Transport: Learning Decentralized Pinch-Lift-Move

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Multi-Quadruped Cooperative Object Transport: Learning Decentralized Pinch-Lift-Move
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.14342v3
- PDF: https://arxiv.org/pdf/2509.14342v3

## Abstract-backed summary

We study decentralized cooperative transport using teams of N-quadruped robots with arm that must
pinch, lift, and move ungraspable objects through physical contact alone. Unlike prior work that
relies on rigid mechanical coupling between robots and objects, we address the more challenging
setting where mechanically independent robots must coordinate through contact forces alone without
any communication or centralized control. To this end, we employ a hierarchical policy architecture
that separates base locomotion from arm control, and propose a constellation reward formulation that
unifies position and orientation tracking to enforce rigid contact behavior. The key insight is
encouraging robots to behave as if rigidly connected to the object through careful reward design and
training curriculum rather than explicit mechanical constraints. Our approach enables coordination
through shared policy parameters and implicit synchronization cues - scaling to arbitrary team sizes
without retraining. We show extensive simulation experiments to demonstrate robust transport across
2-10 robots on diverse object geometries and masses, along with sim2real transfer results on
lightweight objects.

## Key concepts

- [[concepts/autonomous-multi|Autonomous Multi]]
- [[concepts/prior-work|Prior Work]]
- [[concepts/quadruped-robots|Quadruped Robots]]
- [[concepts/robots-must|Robots Must]]

## Source note

- [[sources/0553 - Multi-Quadruped Cooperative Object Transport - Learning Decentralized Pinch-Lift-Move]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Bikram Pandit, Aayam Kumar Shrestha, Alan Fern

