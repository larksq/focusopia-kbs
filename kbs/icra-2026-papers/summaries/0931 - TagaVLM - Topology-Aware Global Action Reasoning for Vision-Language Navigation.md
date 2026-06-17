---
doc_type: short
full_text: sources/0931 - TagaVLM - Topology-Aware Global Action Reasoning for Vision-Language Navigation.md
---

# 0931. TagaVLM: Topology-Aware Global Action Reasoning for Vision-Language Navigation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** TagaVLM: Topology-Aware Global Action Reasoning for Vision-Language Navigation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.02972v2
- PDF: https://arxiv.org/pdf/2603.02972v2

## Abstract-backed summary

Vision-Language Navigation (VLN) presents a unique challenge for Large Vision-Language Models (VLMs)
due to their inherent architectural mismatch: VLMs are primarily pretrained on static, disembodied
vision-language tasks, which fundamentally clash with the dynamic, embodied, and
spatially-structured nature of navigation. Existing large-model-based methods often resort to
converting rich visual and spatial information into text, forcing models to implicitly infer complex
visual-topological relationships or limiting their global action capabilities. To bridge this gap,
we propose TagaVLM (Topology-Aware Global Action reasoning), an end-to-end framework that explicitly
injects topological structures into the VLM backbone. To introduce topological edge information,
Spatial Topology Aware Residual Attention (STAR-Att) directly integrates it into the VLM's
self-attention mechanism, enabling intrinsic spatial reasoning while preserving pretrained
knowledge. To enhance topological node information, an Interleaved Navigation Prompt strengthens
node-level visual-text alignment. Finally, with the embedded topological graph, the model is capable
of global action reasoning, allowing for robust path correction. On the R2R benchmark, TagaVLM
achieves state-of-the-art performance among large-model-based methods, with a Success Rate (SR) of
51.09% and SPL of 47.18 in unseen environments, outperforming prior work by 3.39% in SR and 9.08 in
SPL. This demonstrates that, for embodied spatial reasoning, targeted enhancements on smaller
open-source VLMs can be more effective than brute-force model scaling. The code can be found on our
project page: https://apex-bjut.github.io/Taga-VLM

## Key concepts

- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]
- [[concepts/limiting-their|Limiting Their]]
- [[concepts/navigation-complex|Navigation Complex]]

## Source note

- [[sources/0931 - TagaVLM - Topology-Aware Global Action Reasoning for Vision-Language Navigation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jiaxing Liu, Zexi Zhang, Xiaoyan Li, Boyue Wang, Yongli Hu, Baocai Yin

