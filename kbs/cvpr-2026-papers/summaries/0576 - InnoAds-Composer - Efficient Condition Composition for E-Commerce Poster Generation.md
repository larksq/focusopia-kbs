---
doc_type: short
full_text: sources/0576 - InnoAds-Composer - Efficient Condition Composition for E-Commerce Poster Generation.md
---

# 0576. InnoAds-Composer: Efficient Condition Composition for E-Commerce Poster Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** InnoAds-Composer: Efficient Condition Composition for E-Commerce Poster Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qin_InnoAds-Composer_Efficient_Condition_Composition_for_E-Commerce_Poster_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qin_InnoAds-Composer_Efficient_Condition_Composition_for_E-Commerce_Poster_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

E-commerce product poster generation aims to automatically synthesize a single image that
effectively conveys product information by presenting a subject, text, and a designed style. Recent
diffusion models with fine-grained and efficient controllability have advanced product poster
synthesis, yet they typically rely on multi-stage pipelines, and simultaneous control over subject,
text, and style remains underexplored. Such naive multi-stage pipelines also show three issues: poor
subject fidelity, inaccurate text, and inconsistent style. To address these issues, we propose
InnoAds-Composer, a single-stage framework that enables efficient tri-conditional control tokens
over subject, glyph, and style. To alleviate the quadratic overhead introduced by naive
tri-conditional token concatenation, we perform importance analysis over layers and timesteps and
route each condition only to the most responsive positions, thereby shortening the active token
sequence. Besides, to improve the accuracy of Chinese text rendering, we design a Text Feature
Enhancement Module (TFEM) that integrates features from both glyph images and glyph crops. To
support training and evaluation, we also construct a high-quality e-commerce product poster dataset
and benchmark, which is the first dataset that jointly contains subject, text, and style conditions.
Extensive experiments demonstrate that InnoAds-Composer significantly outperforms existing product
poster methods without obviously increasing inference latency.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0576 - InnoAds-Composer - Efficient Condition Composition for E-Commerce Poster Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qin, Yuxin, Cao, Ke, Liu, Haowei, Ma, Ao, Li, Fengheng, Zhu, Honghe, Zhang, Zheng, Ling, Run, Feng, Wei, He, Xuanhua, Zhang, Zhanjie, Guo, Zhen, Bian, Haoyi, Lv, Jingjing, Shen, Junjie, Law, Ching

