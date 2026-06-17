---
doc_type: short
full_text: sources/0249 - Hint2Gen - Bridging Understanding and Generation via Code-structured Hints.md
---

# 0249. Hint2Gen: Bridging Understanding and Generation via Code-structured Hints

**Source type:** CVPR 2026 accepted paper
**Paper title:** Hint2Gen: Bridging Understanding and Generation via Code-structured Hints
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tu_Hint2Gen_Bridging_Understanding_and_Generation_via_Code-structured_Hints_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tu_Hint2Gen_Bridging_Understanding_and_Generation_via_Code-structured_Hints_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent unified models have made remarkable strides in generating high-quality images, yet they
consistently fail on reasoning-intensive tasks, i.e., solving mazes, assembling tangrams.
Intriguingly, we find that vision-language models (VLMs) and large language models (LLMs) can
accurately solve these tasks, but cannot generate the corresponding images because they lack a
structured visual output interface. This reveals that the core bottleneck is not reasoning capacity,
but the lack of a structured interface to translate high-level reasoning into precise visual output.
To bridge this gap, we propose using code-structured visual hints (i.e., SVG/HTML) overlays that
explicitly encode reasoning steps directly on the image plane. Accordingly, we develop an automatic
data construction pipeline that can generate high-quality code-structured hints for existing
datasets and train a unified model called Hint2Gen based on FLUX.1 Kontext to condition its
generation on such hints. Furthermore, to comprehensively evaluate the effectiveness of our
approach, we introduce Reason2Gen, a benchmark comprising 4,000 samples spanning 20 categories
across 7 core dimensions, including path connectivity, spatial assembly, etc. Extensive experiments
demonstrate that even simply providing such hints as extra inputs--without any retraining--boosts
their performance. And our model significantly outperforms all leading open-source/closed-source
methods on reasoning-aware generation and editing across all the dimensions.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0249 - Hint2Gen - Bridging Understanding and Generation via Code-structured Hints]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tu, Yuanpeng, Chen, Yunpeng, Chen, Xi, Li, Liang, Zhao, Hengshuang

