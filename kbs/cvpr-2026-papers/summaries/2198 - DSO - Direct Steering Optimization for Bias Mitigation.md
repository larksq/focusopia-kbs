---
doc_type: short
full_text: sources/2198 - DSO - Direct Steering Optimization for Bias Mitigation.md
---

# 2198. DSO: Direct Steering Optimization for Bias Mitigation

**Source type:** CVPR 2026 accepted paper
**Paper title:** DSO: Direct Steering Optimization for Bias Mitigation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Paes_DSO_Direct_Steering_Optimization_for_Bias_Mitigation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Paes_DSO_Direct_Steering_Optimization_for_Bias_Mitigation_CVPR_2026_paper.pdf

## Abstract-backed summary

Generative models are often deployed to make decisions on behalf of users, such as vision-language
models (VLMs) identifying which person in a room is a doctor to help visually impaired individuals.
Yet, VLM decisions are influenced by the perceived demographic attributes of people in the input,
which can lead to biased outcomes like failing to identify women as doctors. Moreover, when reducing
bias leads to performance loss, users may have varying needs for balancing bias mitigation with
overall model capabilities, highlighting the demand for methods that enable controllable bias
reduction during inference. Activation steering is a popular approach for inference-time
controllability that has shown potential in inducing safer behavior in large language models (LLMs).
However, we observe that current steering methods struggle to correct biases, where equiprobable
outcomes across demographic groups are required. To address this, we propose Direct Steering
Optimization (DSO) which uses reinforcement learning to find linear transformations for steering
activations, tailored to mitigate bias while maintaining control over model performance. We
demonstrate that DSO achieves state-of-the-art trade-off between fairness and capabilities on both
VLMs and LLMs, while offering practitioners inference-time control over the trade-off. Overall, our
work highlights the benefit of designing steering strategies that are directly optimized to control
model behavior, providing more effective bias intervention than methods that rely on pre-defined
heuristics for controllability.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2198 - DSO - Direct Steering Optimization for Bias Mitigation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Paes, Lucas Monteiro, Sivakumar, Nivedha, Wang, Yinong Oliver, Fedzechkina, Masha, Theobald, Barry-John, Zappella, Luca, Apostoloff, Nicholas

