---
doc_type: short
full_text: sources/3754 - Learning to See through Illumination Extremes with Event Streaming in Multimodal Large Language Models.md
---

# 3754. Learning to See through Illumination Extremes with Event Streaming in Multimodal Large Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning to See through Illumination Extremes with Event Streaming in Multimodal Large Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Learning_to_See_through_Illumination_Extremes_with_Event_Streaming_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Learning_to_See_through_Illumination_Extremes_with_Event_Streaming_in_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal Large Language Models (MLLMs) perform strong vision-language reasoning under standard
conditions but fail in extreme illumination, where RGB inputs lose irrevocable structure and
semantics. We propose Event-MLLM, an event-enhanced model that performs all-light visual reasoning
by dynamically fusing event streams with RGB frames. Two key components drive our approach: an
Illumination Indicator -- a learnable signal derived from a DINOv2 branch that represents exposure
degradation and adaptively modulates event-RGB fusion -- and an Illumination Correction Loss that
aligns fused features with non-degraded (normal-light) semantics in the latent space, compensating
for information lost in extreme lighting. We curate the first multi-illumination event-instruction
corpus for MLLMs, with 2,241 event-RGB samples (around 6 QA pairs each) across diverse scenes and 17
brightness rates (0.05x - 20x), plus an instruct-following benchmark for reasoning, counting, and
fine-grained recognition under extreme lighting. Experiments show that Event-MLLM markedly
outperforms general-purpose, illumination-adaptive, and event-only baselines, setting a new state of
the art in robust multimodal perception and reasoning under challenging illumination.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3754 - Learning to See through Illumination Extremes with Event Streaming in Multimodal Large Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Baoheng, Liu, Jiahui, Zhao, Gui, Zhang, Weizhou, Ma, Yixuan, Jiang, Jun, Chen, Yingxian, Fok, Wilton W.T., Qi, Xiaojuan, So, Hayden Kwok-Hay

