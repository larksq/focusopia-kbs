---
doc_type: short
full_text: sources/1248 - Safe Autonomous Environmental Contact for Soft Robots Using Control Barrier Functions.md
---

# 1248. Safe Autonomous Environmental Contact for Soft Robots Using Control Barrier Functions

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Safe Autonomous Environmental Contact for Soft Robots Using Control Barrier Functions
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2504.14755v2
- PDF: https://arxiv.org/pdf/2504.14755v2

## Abstract-backed summary

Robots built from soft materials will inherently apply lower environmental forces than their rigid
counterparts, and therefore may be more suitable in sensitive settings with unintended contact.
However, these robots' applied forces result from both their design and their control system in
closed-loop, and therefore, ensuring bounds on these forces requires controller synthesis for safety
as well. This article introduces the first feedback controller for a soft manipulator that formally
meets a safety specification with respect to environmental contact. In our proof-of-concept setting,
the robot's environment has known geometry and is deformable with a known elastic modulus. Our
approach maps a bound on applied forces to a safe set of positions of the robot's tip via predicted
deformations of the environment. Then, a quadratic program with Control Barrier Functions in its
constraints is used to supervise a nominal feedback signal, verifiably maintaining the robot's tip
within this safe set. Hardware experiments on a multi-segment soft pneumatic robot demonstrate that
the proposed framework successfully maintains a positive safety margin. This framework represents a
fundamental shift in perspective on control and safety for soft robots, implementing a formally
verifiable logic specification on their pose and contact forces.

## Key concepts

- [[concepts/barrier-functions|Barrier Functions]]
- [[concepts/control-barrier|Control Barrier]]
- [[concepts/control-barrier-functions|Control Barrier Functions]]
- [[concepts/soft-robots|Soft Robots]]

## Source note

- [[sources/1248 - Safe Autonomous Environmental Contact for Soft Robots Using Control Barrier Functions]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Akua K. Dickson, Juan C. Pacheco Garcia, Meredith L. Anderson, Ran Jing, Sarah Alizadeh-Shabdiz, Audrey X. Wang, Charles DeLorey, Zach J. Patterson, Andrew P. Sabelhaus

