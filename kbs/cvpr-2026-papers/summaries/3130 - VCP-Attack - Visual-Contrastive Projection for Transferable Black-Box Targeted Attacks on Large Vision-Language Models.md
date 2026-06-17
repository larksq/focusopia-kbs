---
doc_type: short
full_text: sources/3130 - VCP-Attack - Visual-Contrastive Projection for Transferable Black-Box Targeted Attacks on Large Vision-Language Models.md
---

# 3130. VCP-Attack: Visual-Contrastive Projection for Transferable Black-Box Targeted Attacks on Large Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** VCP-Attack: Visual-Contrastive Projection for Transferable Black-Box Targeted Attacks on Large Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_VCP-Attack_Visual-Contrastive_Projection_for_Transferable_Black-Box_Targeted_Attacks_on_Large_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_VCP-Attack_Visual-Contrastive_Projection_for_Transferable_Black-Box_Targeted_Attacks_on_Large_CVPR_2026_paper.pdf

## Abstract-backed summary

Large vision-language models (LVLMs) have achieved impressive performance across a variety of
multimodal tasks, yet remain vulnerable to targeted adversarial attacks, particularly in black-box
settings. In this paper, we propose VCP-Attack, a transferable targeted attack framework that
combines structured contrastive supervision with subspace-guided perturbation optimization.
Specifically, we employ a dynamic PCA-based projection to constrain perturbations within
semantically meaningful low-dimensional subspaces, and design a multi-sample contrastive loss to
align adversarial features with target semantics while pushing them away from the source semantics.
Extensive experiments on seven open-source and three proprietary LVLMs--including GPT-4o, Claude,
and Gemini--show that VCP-Attack achieves state-of-the-art performance in black-box targeted
attacks. Under a fixed perturbation budget (epsilon = 16/255), our method achieves an average attack
success rate (ASR) of 94.2% on open-source models and 83.1% on proprietary models, surpassing the
strongest baselines by 23.3% and 16.8%, respectively. Notably, VCP-Attack achieves a 95.6% ASR on
GPT-4o. Comprehensive ablation studies and visualizations further validate the effectiveness of the
dynamic subspace projection and semantic contrastive supervision. While evaluated on image
captioning, our approach is model-agnostic and exhibits strong potential for broader applications to
black-box adversarial settings in vision-language tasks.

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3130 - VCP-Attack - Visual-Contrastive Projection for Transferable Black-Box Targeted Attacks on Large Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Jiawei, Du, Minjie, Qin, Zihan, Wang, Zhuoran, Xie, Lizhe, Hu, Yining

