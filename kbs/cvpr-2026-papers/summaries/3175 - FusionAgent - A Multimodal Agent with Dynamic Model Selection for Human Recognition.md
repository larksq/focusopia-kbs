---
doc_type: short
full_text: sources/3175 - FusionAgent - A Multimodal Agent with Dynamic Model Selection for Human Recognition.md
---

# 3175. FusionAgent: A Multimodal Agent with Dynamic Model Selection for Human Recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** FusionAgent: A Multimodal Agent with Dynamic Model Selection for Human Recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_FusionAgent_A_Multimodal_Agent_with_Dynamic_Model_Selection_for_Human_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_FusionAgent_A_Multimodal_Agent_with_Dynamic_Model_Selection_for_Human_CVPR_2026_paper.pdf

## Abstract-backed summary

Model fusion is a key strategy for robust recognition in unconstrained scenarios, as different
models provide complementary strengths. This is especially important for whole-body human
recognition, where biometric cues such as face, gait, and body shape vary across samples and are
typically integrated via score-fusion. However, existing score-fusion strategies are usually static,
invoking all models for every test sample regardless of sample quality or modality reliability. To
overcome these limitations, we propose FusionAgent, a novel agentic framework that leverages a
Multimodal Large Language Model (MLLM) to perform dynamic, sample-specific model selection. Each
expert model is treated as a tool, and through Reinforcement Fine-Tuning (RFT) with a metric-based
reward, the agent learns to adaptively determine the optimal model combination for each test input.
To address the model score misalignment and embedding heterogeneity, we introduce Anchor-based
Confidence Top-k (ACT) score-fusion, which anchors on the most confident model and integrates
complementary predictions in a confidence-aware manner. Extensive experiments on multiple whole-body
biometric benchmarks demonstrate that FusionAgent significantly outperforms SoTA methods while
achieving higher efficiency through fewer model invocations, underscoring the critical role of
dynamic, explainable, and robust model fusion in real-world recognition systems. Project page:
https://fusionagent.github.io/.

## Key concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3175 - FusionAgent - A Multimodal Agent with Dynamic Model Selection for Human Recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Jie, Guo, Xiao, Su, Yiyang, Jain, Anil, Liu, Xiaoming

