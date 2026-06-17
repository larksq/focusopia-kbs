---
doc_type: short
full_text: sources/0529 - SMAP - Semantic Route Planning with Map-Grounded Multimodal Alignment.md
---

# 0529. SMAP: Semantic Route Planning with Map-Grounded Multimodal Alignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** SMAP: Semantic Route Planning with Map-Grounded Multimodal Alignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_SMAP_Semantic_Route_Planning_with_Map-Grounded_Multimodal_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_SMAP_Semantic_Route_Planning_with_Map-Grounded_Multimodal_Alignment_CVPR_2026_paper.pdf

## Abstract-backed summary

Semantic route planning involves generating itineraries that align with user intent while respecting
real-world spatial constraints. However, text-only large language models (LLMs) often hallucinate
geographically implausible routes due to poor spatial grounding. Inspired by how humans use maps for
route planning, we propose the SMAP, which is the first multimodal framework combining user queries,
POI metadata, and map tiles to produce spatially coherent, preference-aware routes. To enhance the
spatial consistency, the SMAP features a two-stage anti-hallucination mechanism: (1) a map-grounded
self-editing pipeline where a multimodal LLM (MLLM) drafts routes and a second MLLM verifies and
refines them using geographic evidence; and (2) hallucination-penalized Direct Preference
Optimization (HDPO) that steers the route generator toward spatially plausible routes by using
verified routes as accepted responses and hallucinated drafts as rejected ones. Additionally, we
introduce MM-Route, the first multimodal dataset for semantic route planning, with 3,000 diverse
queries annotated with POI metadata and map tiles, covering a broad spectrum of geographic
granularities and user intents. Experimental results demonstrate that SMAP significantly reduces
geographical hallucinations and outperforms strong baselines in spatial plausibility and user
alignment. Our project is at https://amap-mobility-intelligence.github.io/SMAP/.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/0529 - SMAP - Semantic Route Planning with Map-Grounded Multimodal Alignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Wenjie, Yang, Chen, Lu, Xin, Wang, Zhen, Liu, Yue, Xi, Bobo, Zhang, Pengbo

