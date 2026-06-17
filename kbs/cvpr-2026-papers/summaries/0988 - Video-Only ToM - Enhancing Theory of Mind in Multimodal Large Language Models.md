---
doc_type: short
full_text: sources/0988 - Video-Only ToM - Enhancing Theory of Mind in Multimodal Large Language Models.md
---

# 0988. Video-Only ToM: Enhancing Theory of Mind in Multimodal Large Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Video-Only ToM: Enhancing Theory of Mind in Multimodal Large Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Video-Only_ToM_Enhancing_Theory_of_Mind_in_Multimodal_Large_Language_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Video-Only_ToM_Enhancing_Theory_of_Mind_in_Multimodal_Large_Language_CVPR_2026_paper.pdf

## Abstract-backed summary

As large language models (LLMs) continue to advance, there is increasing interest in their ability
to infer human mental states and demonstrate a human-like Theory of Mind (ToM). Most existing ToM
evaluations, however, are centered on text-based inputs, while scenarios relying solely on visual
information receive far less attention. This leaves a gap, since real-world human-AI interaction
typically requires multimodal understanding. In addition, many current methods regard the model as a
black box and rarely probe how its internal attention behaves in multiple-choice question answering
(QA). The impact of LLM hallucinations on such tasks is also underexplored from an interpretability
perspective. To address these issues, we introduce VisionToM, a vision-oriented intervention
framework designed to strengthen task-aware reasoning. The core idea is to compute intervention
vectors that align visual representations with the correct semantic targets, thereby steering the
model's attention through different layers of visual features. This guidance reduces the model's
reliance on spurious linguistic priors, leading to more reliable multimodal language model (MLLM)
outputs and better QA performance. Experiments on the EgoToM benchmark--an egocentric, real-world
video dataset for ToM with three multiple-choice QA settings--demonstrate that our method
substantially improves the ToM abilities of MLLMs. Furthermore, results on an additional open-ended
generation task show that VisionToM enables MLLMs to produce free-form explanations that more
accurately capture agents' mental states, pushing machine-human collaboration toward greater
alignment.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0988 - Video-Only ToM - Enhancing Theory of Mind in Multimodal Large Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Siqi, Li, Xinyang, Zou, Bochao, Zhuo, Junbao, Ma, Huimin, Chen, Jiansheng

