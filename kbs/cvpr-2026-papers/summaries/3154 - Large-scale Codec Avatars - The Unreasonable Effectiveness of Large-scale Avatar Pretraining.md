---
doc_type: short
full_text: sources/3154 - Large-scale Codec Avatars - The Unreasonable Effectiveness of Large-scale Avatar Pretraining.md
---

# 3154. Large-scale Codec Avatars: The Unreasonable Effectiveness of Large-scale Avatar Pretraining

**Source type:** CVPR 2026 accepted paper
**Paper title:** Large-scale Codec Avatars: The Unreasonable Effectiveness of Large-scale Avatar Pretraining
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Large-scale_Codec_Avatars_The_Unreasonable_Effectiveness_of_Large-scale_Avatar_Pretraining_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Large-scale_Codec_Avatars_The_Unreasonable_Effectiveness_of_Large-scale_Avatar_Pretraining_CVPR_2026_paper.pdf

## Abstract-backed summary

High-quality 3D avatar modeling faces a critical trade-off between fidelity and generalization. On
the one hand, multi-view studio data enables high-fidelity modeling of humans with precise control
over expressions and poses, but it struggles to generalize to real-world data due to limited scale
and the domain gap between the studio environment and the real world. On the other hand, recent
large-scale avatar models trained on millions of in-the-wild samples show promise for generalization
across a wide range of identities, yet the resulting avatars are often of low-quality due to
inherent 3D ambiguities. To address this, we present Large-Scale Codec Avatars (LCA), a
high-fidelity, full-body 3D avatar model that generalizes to world-scale populations in a
feedforward manner, enabling efficient inference. Inspired by the success of large language models
and vision foundation models, we present, for the first time, a pre/post-training paradigm for 3D
avatar modeling at scale: we pretrain on 1M in-the-wild videos to learn broad priors over appearance
and geometry, then post-train on high-quality curated data to enhance expressivity and fidelity. LCA
generalizes across hair styles, clothing, and demographics while providing precise, fine-grained
facial expressions and finger-level articulation control, with strong identity preservation.
Notably, we observe emergent generalization to relightability and loose garment support to
unconstrained inputs, and zero-shot robustness to stylized imagery, despite the absence of direct
supervision.

## Key concepts

- [[concepts/3d-avatar-reconstruction|3D Avatar Reconstruction]]
- [[concepts/animatable-avatars|Animatable Avatars]]
- [[concepts/human-avatars|Human Avatars]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/3154 - Large-scale Codec Avatars - The Unreasonable Effectiveness of Large-scale Avatar Pretraining]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Junxuan, Khirodkar, Rawal, Zakharov, Egor, Lee, Jihyun, Su, Zhaoen, Dong, Yuan, Martinez, Julieta, Li, Kai, Tan, Qingyang, Shiratori, Takaaki, Hu, Matthew, Guo, Peihong, Huang, Xuhua, Jiang, Zhongshi, Yang, Lingchen, Zarei, Ariyan, Pesavento, Marco, Xu, Yichen, He, Chengan, Wen, He, Nam, Giljoo, Deng, Teng, Borsos, Wyatt, Thakrar, Anjali, Bazin, Jean-Charles, Abdrashitov, Rinat, Stoll, Carsten, Hidalgo, Ginés, Booth, James, Wang, Lucy, Ma, Xiaowen, Rong, Yu, Thalanki, Sairanjith, Cao, Chen, Häne, Christian, Kar, Abhishek, Bouaziz, Sofien, Saragih, Jason, Sheikh, Yaser, Saito, Shunsuke

