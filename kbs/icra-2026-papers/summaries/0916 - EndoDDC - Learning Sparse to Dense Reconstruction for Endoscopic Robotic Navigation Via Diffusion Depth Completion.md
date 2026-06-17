---
doc_type: short
full_text: sources/0916 - EndoDDC - Learning Sparse to Dense Reconstruction for Endoscopic Robotic Navigation Via Diffusion Depth Completion.md
---

# 0916. EndoDDC: Learning Sparse to Dense Reconstruction for Endoscopic Robotic Navigation Via Diffusion Depth Completion

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** EndoDDC: Learning Sparse to Dense Reconstruction for Endoscopic Robotic Navigation Via Diffusion Depth Completion
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.21893v2
- PDF: https://arxiv.org/pdf/2602.21893v2

## Abstract-backed summary

Accurate depth estimation plays a critical role in the navigation of endoscopic surgical robots,
forming the foundation for 3D reconstruction and safe instrument guidance. Fine-tuning pretrained
models heavily relies on endoscopic surgical datasets with precise depth annotations. While existing
self-supervised depth estimation techniques eliminate the need for accurate depth annotations, their
performance degrades in environments with weak textures and variable lighting, leading to sparse
reconstruction with invalid depth estimation. Depth completion using sparse depth maps can mitigate
these issues and improve accuracy. Despite the advances in depth completion techniques in general
fields, their application in endoscopy remains limited. To overcome these limitations, we propose
EndoDDC, an endoscopy depth completion method that integrates images, sparse depth information with
depth gradient features, and optimizes depth maps through a diffusion model, addressing the issues
of weak texture and light reflection in endoscopic environments. Extensive experiments on two
publicly available endoscopy datasets show that our approach outperforms state-of-the-art models in
both depth accuracy and robustness. This demonstrates the potential of our method to reduce visual
errors in complex endoscopic environments. Our code will be released at
https://github.com/yinheng-lin/EndoDDC.

## Key concepts

- [[concepts/fine-tuning|Fine Tuning]]
- [[concepts/navigation-complex|Navigation Complex]]
- [[concepts/remains-limited|Remains Limited]]
- [[concepts/that-integrates|That Integrates]]

## Source note

- [[sources/0916 - EndoDDC - Learning Sparse to Dense Reconstruction for Endoscopic Robotic Navigation Via Diffusion Depth Completion]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yinheng Lin, Yiming Huang, Beilei Cui, Long Bai, Huxin Gao, Hongliang Ren, Jiewen Lai

