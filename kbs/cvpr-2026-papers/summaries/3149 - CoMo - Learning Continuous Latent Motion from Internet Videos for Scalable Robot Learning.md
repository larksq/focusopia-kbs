---
doc_type: short
full_text: sources/3149 - CoMo - Learning Continuous Latent Motion from Internet Videos for Scalable Robot Learning.md
---

# 3149. CoMo: Learning Continuous Latent Motion from Internet Videos for Scalable Robot Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** CoMo: Learning Continuous Latent Motion from Internet Videos for Scalable Robot Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_CoMo_Learning_Continuous_Latent_Motion_from_Internet_Videos_for_Scalable_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_CoMo_Learning_Continuous_Latent_Motion_from_Internet_Videos_for_Scalable_CVPR_2026_paper.pdf

## Abstract-backed summary

Unsupervised learning of latent motion from Internet videos is crucial for robot learning. Existing
discrete methods generally mitigate the shortcut learning caused by extracting excessive static
backgrounds through vector quantization with a small codebook size. However, they suffer from
information loss and struggle to capture more complex and fine-grained dynamics. Moreover, there is
an inherent gap between the distribution of discrete latent motion and continuous robot action,
which hinders the joint learning of a unified policy. We propose CoMo, which aims to learn more
precise continuous latent motion from internet-scale videos. CoMo employs an early temporal
difference (Td) mechanism to increase the shortcut learning difficulty and explicitly enhance motion
cues. Additionally, to ensure latent motion better captures meaningful foregrounds, we further
propose a temporal contrastive learning (Tcl) scheme. Specifically, positive pairs are constructed
with a small future frame temporal offset, while negative pairs are formed by directly reversing the
temporal direction. The proposed Td and Tcl work synergistically and effectively ensure that the
latent motion focuses better on the foreground and reinforces motion cues. Critically, CoMo exhibits
strong zero-shot generalization, enabling it to generate effective pseudo action labels for unseen
videos. Extensive simulated and real-world experiments show that policies co-trained with CoMo
pseudo action labels achieve superior performance with both diffusion and auto-regressive
architectures. The code is available at https://github.com/MCG-NJU/CoMo.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/3149 - CoMo - Learning Continuous Latent Motion from Internet Videos for Scalable Robot Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Jiange, Shi, Yansong, Zhu, Haoyi, Liu, Mingyu, Ma, Kaijing, Wang, Yating, Wu, Gangshan, He, Tong, Wang, Limin

