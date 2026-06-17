---
doc_type: short
full_text: sources/2618 - DiverseDiT - Towards Diverse Representation Learning in Diffusion Transformers.md
---

# 2618. DiverseDiT: Towards Diverse Representation Learning in Diffusion Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** DiverseDiT: Towards Diverse Representation Learning in Diffusion Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_DiverseDiT_Towards_Diverse_Representation_Learning_in_Diffusion_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_DiverseDiT_Towards_Diverse_Representation_Learning_in_Diffusion_Transformers_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent breakthroughs in Diffusion Transformers (DiTs) have revolutionized the field of visual
synthesis due to their superior scalability. To facilitate DiTs' capability of capturing meaningful
internal representations, recent works such as REPA incorporate external pretrained encoders for
representation alignment. However, the underlying mechanisms governing representation learning
within DiTs are not well understood. To this end, we first systematically investigate the
representation dynamics of DiTs. Through analyzing the evolution and influence of internal
representations under various settings, we reveal that representation diversity across blocks is a
crucial factor for effective learning. Based on this key insight, we propose DiverseDiT, a novel
framework that explicitly promotes representation diversity. DiverseDiT incorporates long residual
connections to diversify input representations across blocks and a representation diversity loss to
encourage blocks to learn distinct features. Extensive experiments on ImageNet 256x256 and 512x512
demonstrate that our DiverseDiT yields consistent performance gains and convergence acceleration
when applied to different backbones with various sizes, even when tested on the challenging one-step
generation setting. Furthermore, we show that DiverseDiT is complementary to existing representation
learning techniques, leading to further performance gains. Our work provides valuable insights into
the representation learning dynamics of DiTs and offers a practical approach for enhancing their
performance. Our code is available at https://github.com/kobeshegu/DiverseDiT.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2618 - DiverseDiT - Towards Diverse Representation Learning in Diffusion Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Mengping, Tan, Zhiyu, Li, Binglei, Yang, Xiaomeng, Chen, Hesen, Li, Hao

