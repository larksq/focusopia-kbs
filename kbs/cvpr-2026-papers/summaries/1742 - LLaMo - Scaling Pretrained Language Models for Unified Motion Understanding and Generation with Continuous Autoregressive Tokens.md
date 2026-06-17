---
doc_type: short
full_text: sources/1742 - LLaMo - Scaling Pretrained Language Models for Unified Motion Understanding and Generation with Continuous Autoregressive Tokens.md
---

# 1742. LLaMo: Scaling Pretrained Language Models for Unified Motion Understanding and Generation with Continuous Autoregressive Tokens

**Source type:** CVPR 2026 accepted paper
**Paper title:** LLaMo: Scaling Pretrained Language Models for Unified Motion Understanding and Generation with Continuous Autoregressive Tokens
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_LLaMo_Scaling_Pretrained_Language_Models_for_Unified_Motion_Understanding_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_LLaMo_Scaling_Pretrained_Language_Models_for_Unified_Motion_Understanding_and_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent progress in large models has led to significant advances in unified multimodal generation and
understanding. However, the development of models that unify motion-language generation and
understanding remains largely underexplored. Existing approaches often fine-tune large language
models (LLMs) on paired motion-text data, which can result in catastrophic forgetting of linguistic
capabilities due to the limited scale of available text-motion pairs. Furthermore, prior methods
typically convert motion into discrete representations via quantization to integrate with language
models, introducing substantial jitter artifacts from discrete tokenization. To address these
challenges, we propose LLaMo, a unified framework that extends pretrained LLMs through a
modality-specific Mixture-of-Transformers (MoT) architecture. This design inherently preserves the
language understanding of the base model while enabling scalable multimodal adaptation. We encode
human motion into a causal continuous latent space and maintain the next-token prediction paradigm
in the decoder-only backbone through a lightweight flow-matching head, allowing for streaming motion
generation in real-time (>30 FPS). Leveraging the comprehensive language understanding of pretrained
LLMs and large-scale motion-text pretraining, our experiments demonstrate that LLaMo achieves
high-fidelity text-to-motion generation and motion-to-text captioning in general settings,
especially zero-shot motion generation, marking a significant step towards a general unified
motion-language large model. Here are our project homepage:
https://kunkun0w0.github.io/project/LLaMo/

## Key concepts

- [[concepts/autoregressive-generation|Autoregressive Generation]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]

## Source note

- [[sources/1742 - LLaMo - Scaling Pretrained Language Models for Unified Motion Understanding and Generation with Continuous Autoregressive Tokens]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Zekun, An, Sizhe, Tang, Chengcheng, Guo, Chuan, Shugurov, Ivan, Zhang, Linguang, Zhao, Amy, Sridhar, Srinath, Tao, Lingling, Mittal, Abhay

