---
doc_type: short
full_text: sources/1891 - Let VLMs Grade Their Own Thoughts - A Self-Quantification Approach to Reasoning-Aware Reward Modeling.md
---

# 1891. Let VLMs Grade Their Own Thoughts: A Self-Quantification Approach to Reasoning-Aware Reward Modeling

**Source type:** CVPR 2026 accepted paper
**Paper title:** Let VLMs Grade Their Own Thoughts: A Self-Quantification Approach to Reasoning-Aware Reward Modeling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xi_Let_VLMs_Grade_Their_Own_Thoughts_A_Self-Quantification_Approach_to_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xi_Let_VLMs_Grade_Their_Own_Thoughts_A_Self-Quantification_Approach_to_CVPR_2026_paper.pdf

## Abstract-backed summary

Chain-of-Thought (CoT) is a key technique for enhancing the reasoning capabilities of Vision
Language Models (VLMs). Existing methods often employ Reinforcement Learning (RL) with external
constraints to align the model's reasoning process with human cognitive patterns. However, we argue
that the model's intrinsic reasoning paths may differ from human cognition, and that forcing such
alignment can constrain the model's potential and even degrade its performance. To address this, we
propose leveraging the model's intrinsic self-evaluation to guide its optimization. We hypothesize
that a model's self-generated confidence scores are effective indicators of its reasoning quality.
Based on this evaluation metric, we design two novel reward functions: (1) Sequential Confidence
Rigorous Evaluation (SCRE) for challenging problems that demand strict logical reasoning, and (2)
Intra-group Score Re-ranking (IGSR) for general-purpose, open-ended scenarios. We name our method
Video-RAISE (Reasoning Alignment through Intrinsic Self-Evaluation). Comprehensive experiments on
six video understanding benchmarks demonstrate that Video-RAISE achieves state-of-the-art (SOTA)
performance, significantly outperforming previous methods and even proprietary models, e,g. GPT-4o
and Gemini 1.5 pro. For instance, on the VideoMMMU benchmark, our Video-RAISE achieves a new SOTA
accuracy of 52.8%, outperforming the previous best model by a significant 3.0%. In addition, our
method achieves a reasoning path consistency of 90%, which is double that of the Qwen2.5-VL-Instruct
and even surpasses the performance of supervised fine-tuning.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1891 - Let VLMs Grade Their Own Thoughts - A Self-Quantification Approach to Reasoning-Aware Reward Modeling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xi, Xing, Qiu, Yu, Luo, Ronghua, Chen, Peixian, tong, peilin

