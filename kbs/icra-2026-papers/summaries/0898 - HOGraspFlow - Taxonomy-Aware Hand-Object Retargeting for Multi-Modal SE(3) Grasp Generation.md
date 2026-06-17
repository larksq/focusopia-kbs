---
doc_type: short
full_text: sources/0898 - HOGraspFlow - Taxonomy-Aware Hand-Object Retargeting for Multi-Modal SE(3) Grasp Generation.md
---

# 0898. HOGraspFlow: Taxonomy-Aware Hand-Object Retargeting for Multi-Modal SE(3) Grasp Generation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** HOGraspFlow: Taxonomy-Aware Hand-Object Retargeting for Multi-Modal SE(3) Grasp Generation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.16871v2
- PDF: https://arxiv.org/pdf/2509.16871v2

## Abstract-backed summary

We propose Hand-Object\emph{(HO)GraspFlow}, an affordance-centric approach that retargets a single
RGB with hand-object interaction (HOI) into multi-modal executable parallel jaw grasps without
explicit geometric priors on target objects. Building on foundation models for hand reconstruction
and vision, we synthesize $SE(3)$ grasp poses with denoising flow matching (FM), conditioned on the
following three complementary cues: RGB foundation features as visual semantics, HOI contact
reconstruction, and taxonomy-aware prior on grasp types. Our approach demonstrates high fidelity in
grasp synthesis without explicit HOI contact input or object geometry, while maintaining strong
contact and taxonomy recognition. Another controlled comparison shows that \emph{HOGraspFlow}
consistently outperforms diffusion-based variants (\emph{HOGraspDiff}), achieving high
distributional fidelity and more stable optimization in $SE(3)$. We demonstrate a reliable,
object-agnostic grasp synthesis from human demonstrations in real-world experiments, where an
average success rate of over $83\%$ is achieved. Code: https://github.com/YitianShi/HOGraspFlow

## Key concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/geometry-aware|Geometry Aware]]
- [[concepts/high-fidelity|High Fidelity]]
- [[concepts/multi-modal|Multi Modal]]

## Source note

- [[sources/0898 - HOGraspFlow - Taxonomy-Aware Hand-Object Retargeting for Multi-Modal SE(3) Grasp Generation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yitian Shi, Zicheng Guo, Rosa Wolf, Edgar Welte, Rania Rayyes

