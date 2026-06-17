---
doc_type: short
full_text: sources/3261 - Scaling Zero-Shot Reference-to-Video Generation.md
---

# 3261. Scaling Zero-Shot Reference-to-Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Scaling Zero-Shot Reference-to-Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Scaling_Zero-Shot_Reference-to-Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Scaling_Zero-Shot_Reference-to-Video_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Reference-to-video (R2V) generation aims to synthesize videos that align with a text prompt while
preserving the subject identity from reference images. However, current R2V methods are hindered by
the reliance on explicit reference image-video-text triplets, whose construction is highly expensive
and difficult to scale. We bypass this bottleneck by introducing Saber, a scalable zero-shot
framework that requires no explicit R2V data. Trained exclusively on video-text pairs, Saber employs
a masked training strategy and a tailored attention-based model design to learn identity-consistent
and reference-aware representations. Mask augmentation techniques are further integrated to mitigate
copy-paste artifacts common in reference-to-video generation. Moreover, Saber demonstrates
remarkable generalization capabilities across a varying number of references and achieves superior
performance on the OpenS2V-Eval benchmark compared to methods trained with R2V data.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3261 - Scaling Zero-Shot Reference-to-Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Zijian, Liu, Shikun, Liu, Haozhe, Qiu, Haonan, An, Zhaochong, Ren, Weiming, Liu, Zhiheng, Huang, Xiaoke, Ng, Kam-Woh, Xie, Tian, Han, Xiao, Cong, Yuren, Li, Hang, Zhu, Chuyan, Patel, Aditya, Xiang, Tao, He, Sen

