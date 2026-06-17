---
doc_type: short
full_text: sources/1286 - Beyond the Static-World - Lifelong Learning for All-in-One Medical Image Restoration.md
---

# 1286. Beyond the Static-World: Lifelong Learning for All-in-One Medical Image Restoration

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond the Static-World: Lifelong Learning for All-in-One Medical Image Restoration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shan_Beyond_the_Static-World_Lifelong_Learning_for_All-in-One_Medical_Image_Restoration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shan_Beyond_the_Static-World_Lifelong_Learning_for_All-in-One_Medical_Image_Restoration_CVPR_2026_paper.pdf

## Abstract-backed summary

All-in-one Medical Image Restoration (MedIR) models offer a promising path towards generalized
medical imaging intelligence but face two critical spatiotemporal challenges: 1) Spatial modality
interference, where conflicting gradients from diverse modalities (e.g., MRI, CT, PET) degrade
performance; and 2) a temporal static-world assumption that ignores the continual data streams in
real-world clinical settings, leading to catastrophic forgetting. To address this dual challenge, we
propose a novel lifelong learning framework (called Resilient On-the-fly Medical Enhancement, ROME)
governed by a "disentangle-optimize-consolidate" paradigm. ROME first resolves the foundational
modality conflict via the Modality-Invariant Disentanglement via Adversarial Balancing (MIDAB)
module. It establishes a strategic "adversarial balance" between a "content preservation force" and
a "modality erasure force" to optimize a disentangled, unified feature manifold. Building on this
stable foundation, the Adaptive Feature Consolidation (AFC) module combats forgetting. AFC
dynamically locates an optimal feature consolidation point via a prediction network, enforced by a
novel diversity loss to ensure robust continuous learning. Experiments demonstrate that ROME not
only achieves SOTA performance in static settings but also exhibits superior resilience in rigorous
domain-incremental benchmarks, reducing the average catastrophic performance degradation by over
10%.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-imaging|Medical Imaging]]

## Source note

- [[sources/1286 - Beyond the Static-World - Lifelong Learning for All-in-One Medical Image Restoration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shan, Shihao, Liu, Hongying, Shang, Fanhua, Wan, Liang, Deng, Jingjing

