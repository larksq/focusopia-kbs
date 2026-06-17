---
doc_type: source
venue: CVPR 2026
paper_index: 3554
---

# 3554. BeautyGRPO: Aesthetic Alignment for Face Retouching via Dynamic Path Guidance and Fine-Grained Preference Modeling

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_BeautyGRPO_Aesthetic_Alignment_for_Face_Retouching_via_Dynamic_Path_Guidance_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_BeautyGRPO_Aesthetic_Alignment_for_Face_Retouching_via_Dynamic_Path_Guidance_CVPR_2026_paper.pdf
- Authors: Yang, Jiachen, Lin, Xianhui, Dong, Yi, Zheng, Zebiao, Liu, Xing, Gu, Hong, Fang, Yanmei
- Local PDF: not downloaded

## Linked summary

- [[summaries/3554 - BeautyGRPO - Aesthetic Alignment for Face Retouching via Dynamic Path Guidance and Fine-Grained Preference Modeling]]

## Concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]

## Abstract

Face retouching requires removing subtle imperfections while preserving unique facial identity
features, in order to enhance overall aesthetic appeal. However, existing methods suffer from a
fundamental trade-off. Supervised learning on labeled data is constrained to pixel-level label
mimicry, failing to capture complex subjective human aesthetic preferences. Conversely, while online
reinforcement learning (RL) excels at preference alignment, its stochastic exploration paradigm
conflicts with the high-fidelity demands of face retouching and often introduces noticeable noise
artifacts due to accumulated stochastic drift. To address these limitations, we propose BeautyGRPO,
a reinforcement learning framework that aligns face retouching with human aesthetic preferences. We
construct FRPref-10K, a fine-grained preference dataset covering five key retouching dimensions, and
train a specialized reward model capable of evaluating subtle perceptual differences. To reconcile
exploration and fidelity, we introduce Dynamic Path Guidance (DPG). DPG stabilizes the stochastic
sampling trajectory by dynamically computing an anchor-based ODE path and replanning a guided
trajectory at each sampling timestep, effectively correcting stochastic drift while maintaining
controlled exploration. Extensive experiments show that BeautyGRPO outperforms both specialized face
retouching methods and general image editing models, achieving superior texture quality, more
accurate blemish removal, and overall results that better align with human aesthetic preferences.
Our code will be made publicly available.

