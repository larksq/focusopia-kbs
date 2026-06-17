---
doc_type: short
full_text: sources/3692 - VISion On Request - Enhanced VLLM efficiency with sparse, dynamically selected, vision-language interactions.md
---

# 3692. VISion On Request: Enhanced VLLM efficiency with sparse, dynamically selected, vision-language interactions

**Source type:** CVPR 2026 accepted paper
**Paper title:** VISion On Request: Enhanced VLLM efficiency with sparse, dynamically selected, vision-language interactions
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bulat_VISion_On_Request_Enhanced_VLLM_efficiency_with_sparse_dynamically_selected_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bulat_VISion_On_Request_Enhanced_VLLM_efficiency_with_sparse_dynamically_selected_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing approaches for improving the efficiency of Large Vision-Language Models (LVLMs) are largely
based on the concept of visual token reduction. This approach, however, creates an information
bottleneck that impairs performance, especially on challenging tasks that require fine-grained
understanding and reasoning. In this work, we challenge this paradigm by introducing VISion On
Request (VISOR), a method that reduces inference cost without discarding visual information. Instead
of compressing the image, VISOR improves efficiency by sparsifying the interaction between image and
text tokens. Specifically, the language model attends to the full set of high-resolution visual
tokens through a small, strategically placed set of attention layers: general visual context is
provided by efficient cross-attention between text-image, while a few well-placed and dynamically
selected self-attention layers refine the visual representations themselves, enabling complex,
high-resolution reasoning when needed. Based on this principle, we first train a single universal
network on a range of computational budgets by varying the number of self-attention layers, and then
introduce a lightweight policy mechanism that dynamically allocates visual computation based on
per-sample complexity. Extensive experiments show that VISOR drastically reduces computational cost
while matching or exceeding state-of-the-art results across a diverse suite of benchmarks, and
excels in challenging tasks that require detailed visual understanding.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/3692 - VISion On Request - Enhanced VLLM efficiency with sparse, dynamically selected, vision-language interactions]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bulat, Adrian, Baldrati, Alberto, Metaxas, Ioannis Maniadis, Ouali, Yassine, Tzimiropoulos, Georgios

