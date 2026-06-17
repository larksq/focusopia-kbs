---
doc_type: short
full_text: sources/0445 - VCU-Bridge - Hierarchical Visual Connotation Understanding via Semantic Bridging.md
---

# 0445. VCU-Bridge: Hierarchical Visual Connotation Understanding via Semantic Bridging

**Source type:** CVPR 2026 accepted paper
**Paper title:** VCU-Bridge: Hierarchical Visual Connotation Understanding via Semantic Bridging
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhong_VCU-Bridge_Hierarchical_Visual_Connotation_Understanding_via_Semantic_Bridging_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhong_VCU-Bridge_Hierarchical_Visual_Connotation_Understanding_via_Semantic_Bridging_CVPR_2026_paper.pdf

## Abstract-backed summary

While Multimodal Large Language Models (MLLMs) excel on benchmarks, their processing paradigm
differs from the human ability to integrate visual information. Unlike humans who naturally bridge
details and high-level concepts, models tend to treat these elements in isolation. Prevailing
evaluation protocols often decouple low-level perception from high-level reasoning, overlooking
their semantic and causal dependencies, which yields non-diagnostic results and obscures performance
bottlenecks. We present VCU-Bridge, a framework that operationalizes a human-like hierarchy of
visual connotation understanding: multi-level reasoning that advances from foundational perception
through semantic bridging to abstract connotation, with an explicit evidence-to-inference trace from
concrete cues to abstract conclusions. Building on this framework, we construct HVCU-Bench, a
benchmark for hierarchical visual connotation understanding with explicit, level-wise diagnostics.
Comprehensive experiments demonstrate a consistent decline in performance as reasoning progresses to
higher levels. We further develop a data generation pipeline for instruction tuning guided by Monte
Carlo Tree Search (MCTS) and show that strengthening low-level capabilities yields measurable gains
at higher levels. Interestingly, it not only improves on HVCU-Bench but also brings benefits on
general benchmarks (average +2.53%), especially with substantial gains on MMStar (+7.26%),
demonstrating the significance of the hierarchical thinking pattern and its effectiveness in
enhancing MLLM capabilities.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/0445 - VCU-Bridge - Hierarchical Visual Connotation Understanding via Semantic Bridging]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhong, Ming, Wang, Yuanlei, Zhang, Liuzhou, An, Ruichuan, Zhang, Renrui, Liang, Hao, Lu, Ming, Shen, Ying, Zhang, Wentao

