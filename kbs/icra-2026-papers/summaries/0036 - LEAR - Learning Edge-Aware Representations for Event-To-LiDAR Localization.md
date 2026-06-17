---
doc_type: short
full_text: sources/0036 - LEAR - Learning Edge-Aware Representations for Event-To-LiDAR Localization.md
---

# 0036. LEAR: Learning Edge-Aware Representations for Event-To-LiDAR Localization

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** LEAR: Learning Edge-Aware Representations for Event-To-LiDAR Localization
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.01839v1
- PDF: https://arxiv.org/pdf/2603.01839v1

## Abstract-backed summary

Event cameras offer high-temporal-resolution sensing that remains reliable under high-speed motion
and challenging lighting, making them promising for localization from LiDAR point clouds in
GPS-denied and visually degraded environments. However, aligning sparse, asynchronous events with
dense LiDAR maps is fundamentally ill-posed, as direct correspondence estimation suffers from
modality gaps. We propose LEAR, a dual-task learning framework that jointly estimates edge
structures and dense event-depth flow fields to bridge the sensing-modality divide. Instead of
treating edges as a post-hoc aid, LEAR couples them with flow estimation through a cross-modal
fusion mechanism that injects modality-invariant geometric cues into the motion representation, and
an iterative refinement strategy that enforces mutual consistency between the two tasks over
multiple update steps. This synergy produces edge-aware, depth-aligned flow fields that enable more
robust and accurate pose recovery via Perspective-n-Point (PnP) solvers. On several popular and
challenging datasets, LEAR achieves superior performance over the best prior method. The source
code, trained models, and demo videos are made publicly available online.

## Key concepts

- [[concepts/aware-motion|Aware Motion]]
- [[concepts/environments-however|Environments However]]
- [[concepts/point-clouds|Point Clouds]]
- [[concepts/that-enable|That Enable]]

## Source note

- [[sources/0036 - LEAR - Learning Edge-Aware Representations for Event-To-LiDAR Localization]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Kuangyi Chen, Jun Zhang, Yuxi Hu, Yi Zhou, Friedrich Fraundorfer

