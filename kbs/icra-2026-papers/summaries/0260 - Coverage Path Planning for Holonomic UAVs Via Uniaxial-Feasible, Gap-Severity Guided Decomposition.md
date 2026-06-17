---
doc_type: short
full_text: sources/0260 - Coverage Path Planning for Holonomic UAVs Via Uniaxial-Feasible, Gap-Severity Guided Decomposition.md
---

# 0260. Coverage Path Planning for Holonomic UAVs Via Uniaxial-Feasible, Gap-Severity Guided Decomposition

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Coverage Path Planning for Holonomic UAVs Via Uniaxial-Feasible, Gap-Severity Guided Decomposition
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2505.08060v2
- PDF: https://arxiv.org/pdf/2505.08060v2

## Abstract-backed summary

Modern coverage path planning (CPP) for holonomic UAVs in emergency response must contend with
diverse environments where regions of interest (ROIs) often take the form of highly irregular
polygons, characterized by asymmetric shapes, dense clusters of concavities, and multiple internal
holes. Modern CPP pipelines typically rely on decomposition strategies that overfragment such
polygons into numerous subregions. This increases the number of sweep segments and connectors, which
in turn adds inter-region travel and forces more frequent reorientation. These effects ultimately
result in longer completion times and degraded trajectory quality. We address this with a
decomposition strategy that applies a recursive dual-axis monotonicity criterion with cuts guided by
a cumulative gap severity metric. This approach distributes clusters of concavities more evenly
across subregions and produces a minimal set of partitions that remain sweepable under a
parallel-track maneuver. We pair this with a global optimizer that jointly selects sweep paths and
inter-partition transitions to minimize total path length, transition overhead, and turn count. We
demonstrate that our proposed approach achieves the lowest mean overhead in path length and
completion time across 13 notable CPP pipelines.

## Key concepts

- [[concepts/address-this|Address This]]
- [[concepts/path-planning|Path Planning]]
- [[concepts/planning-that|Planning That]]
- [[concepts/trajectory-planning|Trajectory Planning]]

## Source note

- [[sources/0260 - Coverage Path Planning for Holonomic UAVs Via Uniaxial-Feasible, Gap-Severity Guided Decomposition]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Pedro Antonio Alarcon Granadeno, Jane Cleland-Huang

