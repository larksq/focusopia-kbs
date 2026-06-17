---
doc_type: short
full_text: sources/3143 - PG-VTON - Single-Pass Training-Free Virtual Try-On via Patch-Guided Reference Alignment.md
---

# 3143. PG-VTON: Single-Pass Training-Free Virtual Try-On via Patch-Guided Reference Alignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** PG-VTON: Single-Pass Training-Free Virtual Try-On via Patch-Guided Reference Alignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_PG-VTON_Single-Pass_Training-Free_Virtual_Try-On_via_Patch-Guided_Reference_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_PG-VTON_Single-Pass_Training-Free_Virtual_Try-On_via_Patch-Guided_Reference_Alignment_CVPR_2026_paper.pdf

## Abstract-backed summary

Virtual try-on (VTON) aims to render a target garment onto a person while preserving pose, identity,
and fine-grained appearance. Most existing methods rely on supervised paired data, limiting
cross-domain generalization, while recent training-free approaches, though more robust, require
multiple diffusion calls and complex compositing, making deployment impractical. We propose PG-VTON,
a single-pass, training-free framework based on Patch-Guided Reference Alignment. Our key insight is
that modern inpainting diffusion models already possess strong in-context completion: given a masked
person and a small garment patch, they can synthesize plausible, pose-consistent clothing without
task-specific training. PG-VTON exploits this capability with two lightweight components:
Patch-Anchored Identity Priming (PIP) injects a localized garment patch only in early denoising
steps to anchor garment identity, and Reference-Aware Attention (RAA) strengthens attention from
masked-region tokens to garment tokens to enhance detail transfer, all without modifying model
weights. With a single diffusion pass, PG-VTON achieves state-of-the-art performance among
training-free methods on DressCode and VITON-HD and generalizes effectively to subject insertion.
Code is available at \href https://github.com/PKU-ICST-MIPL/PG-VTON_CVPR2026
https://github.com/PKU-ICST-MIPL/PG-VTON_CVPR2026 .

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/virtual-try-on|Virtual Try-On]]

## Source note

- [[sources/3143 - PG-VTON - Single-Pass Training-Free Virtual Try-On via Patch-Guided Reference Alignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Guohao, Peng, Yuxin

