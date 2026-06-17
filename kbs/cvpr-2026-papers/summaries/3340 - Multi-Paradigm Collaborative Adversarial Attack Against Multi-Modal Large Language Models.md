---
doc_type: short
full_text: sources/3340 - Multi-Paradigm Collaborative Adversarial Attack Against Multi-Modal Large Language Models.md
---

# 3340. Multi-Paradigm Collaborative Adversarial Attack Against Multi-Modal Large Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Multi-Paradigm Collaborative Adversarial Attack Against Multi-Modal Large Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Multi-Paradigm_Collaborative_Adversarial_Attack_Against_Multi-Modal_Large_Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Multi-Paradigm_Collaborative_Adversarial_Attack_Against_Multi-Modal_Large_Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

The rapid progress of Multi-Modal Large Language Models (MLLMs) has significantly advanced
downstream applications. However, this progress also exposes serious transferable adversarial
vulnerabilities. In general, existing adversarial attacks against MLLMs typically rely on surrogate
models trained within a single learning paradigm and perform independent optimisation in their
respective feature spaces. This straightforward setting naturally restricts the richness of feature
representations, delivering limits on the search space and thus impeding the diversity of
adversarial perturbations. To address this, we propose a novel Multi-Paradigm Collaborative Attack
(MPCAttack) framework to boost the transferability of adversarial examples against MLLMs. In
principle, MPCAttack aggregates semantic representations, from both visual images and language
texts, to facilitate joint adversarial optimisation on the aggregated features through a
Multi-Paradigm Collaborative Optimisation (MPCO) strategy. By performing contrastive matching on
multi-paradigm features, MPCO adaptively balances the importance of different paradigm
representations and guides the global perturbation optimisation, effectively alleviating the
representation bias. Extensive experimental results on multiple benchmarks demonstrate the
superiority of MPCAttack, indicating that our solution consistently outperforms state-of-the-art
methods in both targeted and untargeted attacks on open-source and closed-source MLLMs. The code is
released at https://github.com/LiYuanBoJNU/MPCAttack.

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/3340 - Multi-Paradigm Collaborative Adversarial Attack Against Multi-Modal Large Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Yuanbo, Xu, Tianyang, Hu, Cong, Zhou, Tao, Wu, Xiao-Jun, Kittler, Josef

