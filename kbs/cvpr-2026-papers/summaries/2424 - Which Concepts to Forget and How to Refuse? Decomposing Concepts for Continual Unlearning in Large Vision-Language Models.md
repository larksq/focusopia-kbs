---
doc_type: short
full_text: sources/2424 - Which Concepts to Forget and How to Refuse? Decomposing Concepts for Continual Unlearning in Large Vision-Language Models.md
---

# 2424. Which Concepts to Forget and How to Refuse? Decomposing Concepts for Continual Unlearning in Large Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Which Concepts to Forget and How to Refuse? Decomposing Concepts for Continual Unlearning in Large Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jin_Which_Concepts_to_Forget_and_How_to_Refuse_Decomposing_Concepts_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jin_Which_Concepts_to_Forget_and_How_to_Refuse_Decomposing_Concepts_CVPR_2026_paper.pdf

## Abstract-backed summary

Continual unlearning poses the challenge of enabling large vision-language models to selectively
refuse specific image-instruction pairs in response to sequential deletion requests, while
preserving general utility. However, sequential unlearning updates distort shared representations,
creating spurious associations between vision-language pairs and refusal behaviors that hinder
precise identification of refusal targets, resulting in inappropriate refusals. To address this
challenge, we propose a novel continual unlearning framework that grounds refusal behavior in
fine-grained descriptions of visual and textual concepts decomposed from deletion targets. We first
identify which visual-linguistic concept combinations characterize each forget category through a
concept modulator, then determine how to generate appropriate refusal responses via a mixture of
refusal experts, termed refusers, each specialized for concept-aligned refusal generation. To
generate concept-specific refusal responses across sequential tasks, we introduce a multimodal,
concept-driven routing scheme that reuses refusers for tasks sharing similar concepts and adapts
underutilized ones for novel concepts. Extensive experiments on vision-language benchmarks
demonstrate that the proposed framework outperforms existing methods by generating concept-grounded
refusal responses and preserving the general utility across unlearning sequences.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/machine-unlearning|Machine Unlearning]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2424 - Which Concepts to Forget and How to Refuse? Decomposing Concepts for Continual Unlearning in Large Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jin, Hyundong, Han, Dongyoon, Kim, Eunwoo

