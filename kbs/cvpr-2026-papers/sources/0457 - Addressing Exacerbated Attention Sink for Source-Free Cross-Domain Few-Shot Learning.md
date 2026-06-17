---
doc_type: source
venue: CVPR 2026
paper_index: 457
---

# 0457. Addressing Exacerbated Attention Sink for Source-Free Cross-Domain Few-Shot Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yi_Addressing_Exacerbated_Attention_Sink_for_Source-Free_Cross-Domain_Few-Shot_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yi_Addressing_Exacerbated_Attention_Sink_for_Source-Free_Cross-Domain_Few-Shot_Learning_CVPR_2026_paper.pdf
- Authors: Yi, Shuai, Zou, Yixiong, Li, Yuhua, Li, Ruixuan
- Local PDF: not downloaded

## Linked summary

- [[summaries/0457 - Addressing Exacerbated Attention Sink for Source-Free Cross-Domain Few-Shot Learning]]

## Concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Vision-language models (VLMs) like CLIP have shown impressive generalization capabilities, yet their
potential for Cross-Domain Few-Shot Learning (CDFSL) remains underexplored, where the model needs to
transfer source-domain information to target domains with scarce training data. While the attention
sink phenomenon has been observed in VLMs for certain tasks, its role in CDFSL scenarios has not
been studied. In this paper, we uncover a critical issue overlooked by prior works: standard
target-domain few-shot fine-tuning in CDFSL significantly exacerbates the attention sink problem,
leading to poor discriminability across classes. To understand this phenomenon, through extensive
experiments, we interpret it as the model's shortcut learning for domain adaptation: to overcome the
huge domain gap between the source and target domains, the model shows a high tendency to push
tokens that are initially closer to target-domain classes (i.e., simple tokens) to be even closer to
these classes, exacerbating the attention sink and wasting the capability of learning other
discriminative but initially further tokens (i.e., hard tokens). To address this, we propose a novel
approach to dynamically re-weight tokens according to their relevance with target-domain classes
during the target-domain finetuning, which explicitly suppresses the model's reliance on these
simple tokens and enhances the learning of hard tokens, reducing sink tokens and enhancing
discriminability. Extensive experiments on four benchmark datasets validate the rationale of our
method, demonstrating new state-of-the-art performance. Our codes are available at
https://github.com/shuaiyi308/TIR.

