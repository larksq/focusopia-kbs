---
doc_type: short
full_text: sources/0277 - Multi-level Causal LLM-based Text-to-Motion Generation with Human Alignment.md
---

# 0277. Multi-level Causal LLM-based Text-to-Motion Generation with Human Alignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** Multi-level Causal LLM-based Text-to-Motion Generation with Human Alignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Multi-level_Causal_LLM-based_Text-to-Motion_Generation_with_Human_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Multi-level_Causal_LLM-based_Text-to-Motion_Generation_with_Human_Alignment_CVPR_2026_paper.pdf

## Abstract-backed summary

Although progress has been made in LLM-based text-driven motion generation, it still has the
limitations of generating fine-grained and semantically consistent motions. These limitations stem
from: 1) fine-grained motion quantization errors; 2) mismatches between causal reasoning language
and non-causal motion representation; and 3) lack of human preference alignment. To solve them, this
paper proposes MoTiGA, a multi-level causal LLM-based text-to-motion generation framework with human
alignment. Firstly, MoTiGA employs Causal RVQ-VAE for multi-level causal fine-grained motion
representation, then explores iterative residual quantization and causal convolutions to reduce
fine-grained motion quantization errors, while preserving the causality as language presentation.
Furthermore, the framework incorporates a time-lagged causal prediction strategy, enabling parallel
prediction across motion token levels while maintaining temporal dependencies. Finally, to enhance
human alignment, we propose Multi-level Hybrid-weighted Preference Optimization (MHPO), which
dynamically adjusts semantic similarity weighting and continuous similarity scores. For MHPO, we
also release the HumanML3D-R dataset, the first large-scale preference dataset for motion
generation, with 101,490 human preference pairs. Evaluations show MoTiGA's superior performance,
with an 82.3% FID improvement on HumanML3D and a 64.7% improvement on KIT-ML over other LLM-based
methods.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0277 - Multi-level Causal LLM-based Text-to-Motion Generation with Human Alignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Xiaodong, Bao, Qian, Liu, Xudong, Fang, Jianping, Fang, Jintao, Zhang, Yongdong, Mei, Tao, Liu, Wu

