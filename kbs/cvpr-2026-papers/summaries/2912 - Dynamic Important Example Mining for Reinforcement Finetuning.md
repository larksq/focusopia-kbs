---
doc_type: short
full_text: sources/2912 - Dynamic Important Example Mining for Reinforcement Finetuning.md
---

# 2912. Dynamic Important Example Mining for Reinforcement Finetuning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Dynamic Important Example Mining for Reinforcement Finetuning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tan_Dynamic_Important_Example_Mining_for_Reinforcement_Finetuning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tan_Dynamic_Important_Example_Mining_for_Reinforcement_Finetuning_CVPR_2026_paper.pdf

## Abstract-backed summary

Reinforcement fine-tuning (RFT) is increasingly used to strengthen the reasoning abilities of large
models, yet its effectiveness is bound by how training data are selected and used. Most data-centric
RFT methods rely on static or heuristic sample selection, implicitly assuming a sample's value is
fixed over training. This overlooks the non-stationary dynamics of policy learning and can lead to
suboptimal updates. We propose Dynamic Important Example Mining (DIEM), a principled and fully
automated framework that makes data utilization adaptive throughout RFT. DIEM integrates two
components into each optimization step: (i) a gradient-alignment importance estimator that
efficiently approximates each sample's marginal contribution to policy improvement; and (ii) a
constrained batch reweighting scheme that maximizes aggregate utility while preserving the update's
gradient magnitude to stabilize optimization. Across several reasoning benchmarks, DIEM consistently
outperforms strong static and dynamic baselines. The code will be released via
https://github.com/hrtan/DIEM.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]
- [[concepts/preference-learning|Preference Learning]]

## Source note

- [[sources/2912 - Dynamic Important Example Mining for Reinforcement Finetuning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tan, Haoru, Wu, Sitong, Chen, Yanfeng, Zhao, Shizhen, Sun, Yang-Tian, Liu, Tianjia, Chang, Chirui, Zhang, Shaofeng, Sun, Samm, Wu, Xiuzhe, Xie, Ruobing, Qi, Xiaojuan

