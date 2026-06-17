---
doc_type: short
full_text: sources/0708 - Reactive Slip Control in Multifingered Grasping - Hybrid Tactile Sensing and Internal-Force Optimization.md
---

# 0708. Reactive Slip Control in Multifingered Grasping: Hybrid Tactile Sensing and Internal-Force Optimization

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Reactive Slip Control in Multifingered Grasping: Hybrid Tactile Sensing and Internal-Force Optimization
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.16127v3
- PDF: https://arxiv.org/pdf/2602.16127v3

## Abstract-backed summary

We build a low-level reflex control layer driven by fast tactile feedback for multifinger grasp
stabilization. Our hybrid approach combines learned tactile slip detection with model-based
internal-force control to halt in-hand slip while preserving the object-level wrench. The multimodal
tactile stack integrates piezoelectric sensing (PzE) for fast slip cues and piezoresistive arrays
(PzR) for contact localization, enabling online construction of a contact-centric grasp
representation without prior object knowledge. Experiments demonstrate reactive stabilization of
multifingered grasps under external perturbations, without explicit friction models or direct force
sensing. In controlled trials, slip onset is detected after 20.4 +/- 6 ms. The framework yields a
theoretical grasp response latency on the order of 30 ms, with grasp-model updates in less than 5 ms
and internal-force selection in about 4 ms. The analysis supports the feasibility of sub-50 ms
tactile-driven grasp responses, aligned with human reflex baselines.

## Key concepts

- [[concepts/aware-control|Aware Control]]
- [[concepts/control-barrier|Control Barrier]]
- [[concepts/control-barrier-functions|Control Barrier Functions]]
- [[concepts/low-level|Low Level]]

## Source note

- [[sources/0708 - Reactive Slip Control in Multifingered Grasping - Hybrid Tactile Sensing and Internal-Force Optimization]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Théo Ayral, Saifeddine Aloui, Mathieu Grossard

