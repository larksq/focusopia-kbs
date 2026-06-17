---
doc_type: short
full_text: sources/1556 - CLIPoint3D - Language-Grounded Few-Shot Unsupervised 3D Point Cloud Domain Adaptation.md
---

# 1556. CLIPoint3D: Language-Grounded Few-Shot Unsupervised 3D Point Cloud Domain Adaptation

**Source type:** CVPR 2026 accepted paper
**Paper title:** CLIPoint3D: Language-Grounded Few-Shot Unsupervised 3D Point Cloud Domain Adaptation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Singha_CLIPoint3D_Language-Grounded_Few-Shot_Unsupervised_3D_Point_Cloud_Domain_Adaptation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Singha_CLIPoint3D_Language-Grounded_Few-Shot_Unsupervised_3D_Point_Cloud_Domain_Adaptation_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent vision-language models (VLMs) such as CLIP demonstrate impressive cross-modal reasoning,
extending beyond images to 3D perception. Yet, these models remain fragile under domain shifts,
especially when adapting from synthetic to real-world point clouds. Conventional 3D domain
adaptation approaches rely on heavy trainable encoders, yielding strong accuracy but at the cost of
efficiency. We introduce CLIPoint3D, the first framework for few-shot unsupervised 3D point cloud
domain adaptation built upon CLIP. Our approach projects 3D samples into multiple depth maps and
exploits the frozen CLIP backbone, refined through a knowledge-driven prompt tuning scheme that
integrates high-level language priors with geometric cues from a lightweight 3D encoder. To adapt
task-specific features effectively, we apply parameter-efficient fine-tuning to CLIP's encoders and
design an entropy-guided view sampling strategy for selecting confident projections. Furthermore, an
optimal transport-based alignment loss and an uncertainty-aware prototype alignment loss
collaboratively bridge source-target distribution gaps while maintaining class separability.
Extensive experiments on PointDA-10 and GraspNetPC-10 benchmarks show that CLIPoint3D achieves
consistent 3-16% accuracy gains over both CLIP-based and conventional encoder-based baselines.
Project page: https://sarthakm320.github.io/CLIPoint3D.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1556 - CLIPoint3D - Language-Grounded Few-Shot Unsupervised 3D Point Cloud Domain Adaptation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Singha, Mainak, Mehrotra, Sarthak, Casari, Paolo, Chaudhuri, Subhasis, Ricci, Elisa, Banerjee, Biplab

