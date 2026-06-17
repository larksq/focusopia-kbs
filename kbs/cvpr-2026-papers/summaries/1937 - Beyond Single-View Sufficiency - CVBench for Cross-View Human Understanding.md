---
doc_type: short
full_text: sources/1937 - Beyond Single-View Sufficiency - CVBench for Cross-View Human Understanding.md
---

# 1937. Beyond Single-View Sufficiency: CVBench for Cross-View Human Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond Single-View Sufficiency: CVBench for Cross-View Human Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guo_Beyond_Single-View_Sufficiency_CVBench_for_Cross-View_Human_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_Beyond_Single-View_Sufficiency_CVBench_for_Cross-View_Human_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Human perception of social environments is inherently a multi-view synthesis problem, requiring the
integration of complementary and often occluded information across space and time. However, existing
benchmarks for Multimodal Large Language Models (MLLMs) are overwhelmingly predicated on a
"sufficient-view" assumption, rewarding single-view pattern recognition while failing to evaluate
cross-view fusion. To address this critical gap, we introduce CVBench, a large-scale, multi-task
benchmark for cross-view human understanding. CVBench comprises 3,000 challenging questions across
12 spatial and temporal tasks, where every item is designed with verifiable single-view
insufficiency, mandating that models synthesize disparate evidence to resolve ambiguities. Our
comprehensive evaluation of state-of-the-art open and closed-source MLLMs reveals a substantial
performance gap, with the best models falling nearly 50 points behind human performance. We identify
a systemic failure mechanism across all models: a dominant "Single-View Bias", whereby models ignore
conflicting evidence and default to the most confident but incorrect single-view prediction. This
demonstrates that current MLLMs lack the fundamental mechanisms for geometric grounding, identity
persistence, and true spatio-temporal fusion. CVBench provides a rigorous diagnostic framework to
catalyze the development of next-generation, cross-view-aware architectures.

## Key concepts

- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/1937 - Beyond Single-View Sufficiency - CVBench for Cross-View Human Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guo, Tianchen, Liu, Chen, Yu, Xin

