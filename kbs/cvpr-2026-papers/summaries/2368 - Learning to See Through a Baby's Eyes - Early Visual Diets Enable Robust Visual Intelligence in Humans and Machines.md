---
doc_type: short
full_text: sources/2368 - Learning to See Through a Baby's Eyes - Early Visual Diets Enable Robust Visual Intelligence in Humans and Machines.md
---

# 2368. Learning to See Through a Baby's Eyes: Early Visual Diets Enable Robust Visual Intelligence in Humans and Machines

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning to See Through a Baby's Eyes: Early Visual Diets Enable Robust Visual Intelligence in Humans and Machines
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cai_Learning_to_See_Through_a_Babys_Eyes_Early_Visual_Diets_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cai_Learning_to_See_Through_a_Babys_Eyes_Early_Visual_Diets_CVPR_2026_paper.pdf

## Abstract-backed summary

Newborns perceive the world with low-acuity, color-degraded, and temporally continuous vision, which
gradually sharpens as infants develop. To explore the ecological advantages of such staged "visual
diets", we train self-supervised learning (SSL) models on object-centric videos under constraints
that simulate infant vision: grayscale-to-color (C), blur-to-sharp (A), and preserved temporal
continuity (T)--collectively termed CATDiet. For evaluation, we establish a comprehensive benchmark
across ten datasets, covering clean and corrupted image recognition, texture-shape cue conflict
tests, silhouette recognition, depth-order classification, and the visual cliff paradigm.All CATDiet
variants demonstrate enhanced robustness in object recognition, despite being trained solely on
object-centric videos. Remarkably, models also exhibit biologically aligned developmental patterns,
including neural plasticity changes mirroring synaptic density in macaque V1 and behaviors
resembling infants' visual cliff responses. Building on these insights, CombDiet initializes SSL
with CATDiet before standard training while preserving temporal continuity. Trained on
object-centric or head-mounted infant videos, CombDiet outperforms standard SSL on both in-domain
and out-of-domain object recognition and depth perception. Together, these results suggest that the
developmental progression of early infant visual experience offers a powerful reverse-engineering
framework for understanding the emergence of robust visual intelligence in machines. All code, data,
and models are available at Github.

## Key concepts

- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/2368 - Learning to See Through a Baby's Eyes - Early Visual Diets Enable Robust Visual Intelligence in Humans and Machines]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cai, Yusen, Lin, Qing, Nunna, Bhargava Satya, Zhang, Mengmi

