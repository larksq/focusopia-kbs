---
doc_type: source
venue: CVPR 2026
paper_index: 3365
---

# 3365. DecoVLN: Decoupling Observation, Reasoning, and Correction for Vision-and-Language Navigation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xin_DecoVLN_Decoupling_Observation_Reasoning_and_Correction_for_Vision-and-Language_Navigation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xin_DecoVLN_Decoupling_Observation_Reasoning_and_Correction_for_Vision-and-Language_Navigation_CVPR_2026_paper.pdf
- Authors: Xin, Zihao, Li, Wentong, Jiang, Yixuan, Wang, Bin, Cong, Runmin, Qin, Jie, Huang, Shengjun
- Local PDF: not downloaded

## Linked summary

- [[summaries/3365 - DecoVLN - Decoupling Observation, Reasoning, and Correction for Vision-and-Language Navigation]]

## Concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/vision-and-language-navigation|Vision-and-Language Navigation]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-navigation|Vision-Language Navigation]]

## Abstract

Vision-and-Language Navigation (VLN) requires agents to follow long-horizon instructions and
navigate complex 3D environments. However, existing approaches face two major challenges:
constructing an effective long-term memory bank and overcoming the compounding errors problem. To
address these issues, we propose DecoVLN, an effective framework designed for robust streaming
perception and closed-loop control in long-horizon navigation. First, we formulate long-term memory
construction as an optimization problem and introduce adaptive refinement mechanism that selects
frames from a historical candidate pool by iteratively optimizing a unified scoring function. This
function jointly balances three key criteria: semantic relevance to the instruction, visual
diversity from the selected memory, and temporal coverage of the historical trajectory. Second, to
alleviate compounding errors, we introduce a state-action pair-level corrective finetuning strategy.
By leveraging geodesic distance between states to precisely quantify deviation from the expert
trajectory, the agent collects high-quality state-action pairs in the trusted region while filtering
out the polluted data with low relevance. This improves both the efficiency and stability of error
correction. Extensive experiments demonstrate the effectiveness of DecoVLN, and we have deployed it
in real-world environments.

