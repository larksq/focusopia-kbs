---
doc_type: short
full_text: sources/0698 - Evo-1 - Lightweight Vision-Language-Action Model with Preserved Semantic Alignment.md
---

# 0698. Evo-1: Lightweight Vision-Language-Action Model with Preserved Semantic Alignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** Evo-1: Lightweight Vision-Language-Action Model with Preserved Semantic Alignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_Evo-1_Lightweight_Vision-Language-Action_Model_with_Preserved_Semantic_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_Evo-1_Lightweight_Vision-Language-Action_Model_with_Preserved_Semantic_Alignment_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language-Action (VLA) models have emerged as a powerful framework that unifies perception,
language, and control, enabling robots to perform diverse tasks through multimodal understanding.
However, current VLA models typically contain massive parameters and rely heavily on large-scale
robot data pretraining, leading to high computational costs during training, as well as limited
deployability for real-time inference.Moreover, most training paradigms often degrade the perceptual
representations of the Vision-Language backbone, resulting in overfitting and poor generalization to
downstream tasks.In this work, we present Evo-1, a lightweight VLA model that reduces computation
and improves deployment efficiency, while maintaining strong performance without pretraining on
robot data. Evo-1 builds on a native multimodal Vision-Language model (VLM), incorporating a novel
cross-modulated diffusion transformer along with an optimized integration module, together forming
an effective architecture.We further introduce a two-stage training paradigm that progressively
aligns action with perception, preserving the representations of the VLM.Notably, with only 0.77
billion parameters, Evo-1 achieves state-of-the-art results on the Meta-World and RoboTwin suite,
surpassing the previous best models by 12.4% and 6.9%, respectively, and also attains a competitive
result of 94.8% on LIBERO.In real-world evaluations, Evo-1 attains a 78% success rate with high
inference frequency and low memory overhead, outperforming all baseline methods.We release code,
data, and model weights to facilitate future research on lightweight and efficient VLA models.

## Key concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/0698 - Evo-1 - Lightweight Vision-Language-Action Model with Preserved Semantic Alignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lin, Tao, Zhong, Yilei, Du, Yuxin, Zhang, Jingjing, Liu, Jiting, Chen, Yinxinyu, Gu, Encheng, Liu, Ziyan, Cai, Hongyi, Zou, Yanwen, Zou, Lixing, Zhou, Zhaoye, Li, Gen, Zhao, Bo

