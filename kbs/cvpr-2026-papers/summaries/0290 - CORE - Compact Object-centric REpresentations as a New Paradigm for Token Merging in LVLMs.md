---
doc_type: short
full_text: sources/0290 - CORE - Compact Object-centric REpresentations as a New Paradigm for Token Merging in LVLMs.md
---

# 0290. CORE: Compact Object-centric REpresentations as a New Paradigm for Token Merging in LVLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** CORE: Compact Object-centric REpresentations as a New Paradigm for Token Merging in LVLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lei_CORE_Compact_Object-centric_REpresentations_as_a_New_Paradigm_for_Token_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lei_CORE_Compact_Object-centric_REpresentations_as_a_New_Paradigm_for_Token_CVPR_2026_paper.pdf

## Abstract-backed summary

Large Vision-Language Models (LVLMs) usually suffer from prohibitive computational and memory costs
due to the quadratic growth of visual tokens with image resolution. Existing token compression
methods, while varied, often lack a high-level semantic understanding, leading to suboptimal merges,
information redundancy, or context loss. To address these limitations, we introduce CORE (Compact
Object-centric REpresentations), a new paradigm for visual token compression. CORE leverages an
efficient segmentation decoder to generate object masks, which serve as a high-level semantic prior
to guide the merging of visual tokens into a compact set of object-centric representations.
Furthermore, a novel centroid-guided sorting mechanism restores a coherent spatial order to the
merged tokens, preserving vital positional information. Extensive experiments show that CORE not
only establishes a new state-of-the-art on six authoritative benchmarks for fixed-rate compression,
but also achieves dramatic efficiency gains in adaptive-rate settings. Even under extreme
compression, after aggressively retaining with only 2.2% of all visual tokens, CORE still maintains
97.4% of baseline performance. Our work demonstrates the superiority of object-centric
representations for efficient and effective LVLM processing. The code is available at
https://github.com/jingyulei/CORE.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0290 - CORE - Compact Object-centric REpresentations as a New Paradigm for Token Merging in LVLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lei, Jingyu, Wang, Gaoang, Lee, Der-Horng

