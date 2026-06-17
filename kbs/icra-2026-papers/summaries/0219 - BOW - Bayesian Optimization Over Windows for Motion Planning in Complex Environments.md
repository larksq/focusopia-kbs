---
doc_type: short
full_text: sources/0219 - BOW - Bayesian Optimization Over Windows for Motion Planning in Complex Environments.md
---

# 0219. BOW: Bayesian Optimization Over Windows for Motion Planning in Complex Environments

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** BOW: Bayesian Optimization Over Windows for Motion Planning in Complex Environments
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2508.13052v1
- PDF: https://arxiv.org/pdf/2508.13052v1

## Abstract-backed summary

This paper introduces the BOW Planner, a scalable motion planning algorithm designed to navigate
robots through complex environments using constrained Bayesian optimization (CBO). Unlike
traditional methods, which often struggle with kinodynamic constraints such as velocity and
acceleration limits, the BOW Planner excels by concentrating on a planning window of reachable
velocities and employing CBO to sample control inputs efficiently. This approach enables the planner
to manage high-dimensional objective functions and stringent safety constraints with minimal
sampling, ensuring rapid and secure trajectory generation. Theoretical analysis confirms the
algorithm's asymptotic convergence to near-optimal solutions, while extensive evaluations in
cluttered and constrained settings reveal substantial improvements in computation times, trajectory
lengths, and solution times compared to existing techniques. Successfully deployed across various
real-world robotic systems, the BOW Planner demonstrates its practical significance through
exceptional sample efficiency, safety-aware optimization, and rapid planning capabilities, making it
a valuable tool for advancing robotic applications. The BOW Planner is released as an open-source
package and videos of real-world and simulated experiments are available at
https://bow-web.github.io.

## Key concepts

- [[concepts/aware-motion|Aware Motion]]
- [[concepts/cluttered-environments|Cluttered Environments]]
- [[concepts/complex-environments|Complex Environments]]
- [[concepts/motion-planning|Motion Planning]]

## Source note

- [[sources/0219 - BOW - Bayesian Optimization Over Windows for Motion Planning in Complex Environments]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Sourav Raxit, Abdullah Al Redwan Newaz, Paulo Padrao, Jose Fuentes, Leonardo Bobadilla

