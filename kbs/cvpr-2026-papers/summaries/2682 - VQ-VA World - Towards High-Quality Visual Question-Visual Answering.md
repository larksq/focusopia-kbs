---
doc_type: short
full_text: sources/2682 - VQ-VA World - Towards High-Quality Visual Question-Visual Answering.md
---

# 2682. VQ-VA World: Towards High-Quality Visual Question-Visual Answering

**Source type:** CVPR 2026 accepted paper
**Paper title:** VQ-VA World: Towards High-Quality Visual Question-Visual Answering
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gou_VQ-VA_World_Towards_High-Quality_Visual_Question-Visual_Answering_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gou_VQ-VA_World_Towards_High-Quality_Visual_Question-Visual_Answering_CVPR_2026_paper.pdf

## Abstract-backed summary

This paper studies Visual Question-Visual Answering (VQ-VA): generating an image, rather than text,
in response to a visual question---an ability that has recently emerged in proprietary systems such
as NanoBanana and GPT-Image. To also bring this capability to open-source models, we introduce VQ-VA
World, a data-centric framework built around an agentic pipeline for large-scale, targeted data
construction. Leveraging web-scale deployment, this pipeline crawls a massive amount of ~1.8M
high-quality, interleaved image-text samples for model training. For evaluation, we further release
IntelligentBench, a human-curated benchmark that systematically assesses VQ-VA along the aspects of
world knowledge, design knowledge, and reasoning. Training with VQ-VA World data yields strong
empirical gains: it helps LightFusion attain 53.06 on IntelligentBench, substantially surpassing the
best prior open-source baselines (i.e., 7.78 from vanilla LightFusion; 1.94 from UniWorld-V1), and
significantly narrowing the gap toward leading proprietary systems (e.g., 81.67 from NanoBanana;
82.64 from GPT-Image). By releasing the full suite of model weights, datasets, and pipelines, our
work will greatly stimulate future research on VQ-VA. Our project is publicly available at
https://github.com/chenhuigou/VQ-VA-World.

## Key concepts

- [[concepts/driving-world-models|Driving World Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2682 - VQ-VA World - Towards High-Quality Visual Question-Visual Answering]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gou, Chenhui, Chen, Zilong, Wang, Zeyu, Li, Feng, Zhu, Deyao, Duan, Zicheng, Li, Kunchang, Deng, Chaorui, Yuan, Hongyi, Fan, Haoqi, Xie, Cihang, Cai, Jianfei, Rezatofighi, Hamid

