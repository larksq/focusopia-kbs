---
doc_type: short
full_text: sources/3199 - Exploring Visual Pretraining for Learning Language Intelligence.md
---

# 3199. Exploring Visual Pretraining for Learning Language Intelligence

**Source type:** CVPR 2026 accepted paper
**Paper title:** Exploring Visual Pretraining for Learning Language Intelligence
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_Exploring_Visual_Pretraining_for_Learning_Language_Intelligence_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_Exploring_Visual_Pretraining_for_Learning_Language_Intelligence_CVPR_2026_paper.pdf

## Abstract-backed summary

While the most fundamental pretraining paradigm typically trains modality-specific models on their
respective datasets, the Platonic Representation Hypothesis that representations eventually align
across modalities as data and model scale suggests an intriguing possibility: large language models
(LLMs) could be pretrained on visual corpora to reach parity with text-pretrained models, thereby
expanding data sources to break the text-scaling bottlenecks, and leveraging richer visual cues for
more comprehensive corpus understanding. This paper makes the first attempt to demonstrate the
feasibility of this implication by introducing Masked Autoregressive Pretraining for Learning
language intelligencE (MAPLE), a novel visual pretraining paradigm for LLMs that leverages raw
document images to improve language intelligence. MAPLE is universal to integrate masked
auto-regressive models with various LLM backbones, where the LLMs are incentivized to generate
latent hypotheses for the masked regions based on the unmasked regions. We verify MAPLE in the
domain of math reasoning with multiple LLM backbones and show that MAPLE consistently surpasses
text-only pretraining relatively by at most 40.2% on average accuracy across four math reasoning
benchmarks. Further analyses show that visually pretrained LLMs learn a shared latent space that
aligns document visuals with text and exploits layout and structural cues, supporting visual
pretraining as a feasible and scalable route to stronger language models.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3199 - Exploring Visual Pretraining for Learning Language Intelligence]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Zhonghan, Zhang, Yiming, Zhang, Wenwei, Zhao, Haiteng, Wei, Xingguang, Gao, Zhangwei, Liu, Kuikun, Gu, Yuzhe, Wu, Size, Huang, Haian, Gao, Jianfei, Lv, Haijun, Song, Demin, Zhou, Yunhua, Guo, Qipeng, Wang, Gaoang, Chen, Kai

