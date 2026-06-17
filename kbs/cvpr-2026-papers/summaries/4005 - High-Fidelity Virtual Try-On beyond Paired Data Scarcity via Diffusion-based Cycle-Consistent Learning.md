---
doc_type: short
full_text: sources/4005 - High-Fidelity Virtual Try-On beyond Paired Data Scarcity via Diffusion-based Cycle-Consistent Learning.md
---

# 4005. High-Fidelity Virtual Try-On beyond Paired Data Scarcity via Diffusion-based Cycle-Consistent Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** High-Fidelity Virtual Try-On beyond Paired Data Scarcity via Diffusion-based Cycle-Consistent Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_High-Fidelity_Virtual_Try-On_beyond_Paired_Data_Scarcity_via_Diffusion-based_Cycle-Consistent_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_High-Fidelity_Virtual_Try-On_beyond_Paired_Data_Scarcity_via_Diffusion-based_Cycle-Consistent_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion-based virtual try-on methods rely on vast high-quality garment-person pairs, which are
scarce in practice due to the high cost of data collection and preprocessing, limiting their
performance in real-world scenarios.To overcome this bottleneck, we propose Cycle-Consistent Virtual
Try-On (CCVTON), a diffusion-based approach that enables effective training using massive
in-the-wild person images. Specifically, CCVTON introduces a Cycle-Consistent Learning (CCL)
strategy that just employs a single unified generative model to disentangle a garment from a person
image (try-off branch) and transfer it to the same individual (try-on branch), forming a
reconstruction cycle. To this end, we first warm up a Unified Diffusion Transformer (UDiT) on
open-source paired data to acquire basic try-on and try-off capabilities. When adapting UDiT to
in-the-wild person images, we employ a Multi-Criteria Filtering Operation to select high-quality
garments disentangled from person images by the pretrained UDiT. These filtered garments are not
used as inputs for CCL, but serve as soft constraints for a perceptual regularization loss,
preventing the try-off branch from collapsing to trivial copying. In addition, we propose
garment-aware mask generation with a two-stage refinement process to suppress garment leakage while
maintaining person consistency. Extensive experiments show that CCVTON achieves state-of-the-art
results.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/virtual-try-on|Virtual Try-On]]

## Source note

- [[sources/4005 - High-Fidelity Virtual Try-On beyond Paired Data Scarcity via Diffusion-based Cycle-Consistent Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Jia, Dai, Yijing, Cao, Tingfeng, Wu, Meiling, Luo, Tao, Zhang, Jian Dong, Lu, Guangming, Zeng, Xiaoyi

