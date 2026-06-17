---
doc_type: short
full_text: sources/1391 - SegCompass - Exploring Interpretable Alignment with Sparse Autoencoders for Enhanced Reasoning Segmentation.md
---

# 1391. SegCompass: Exploring Interpretable Alignment with Sparse Autoencoders for Enhanced Reasoning Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** SegCompass: Exploring Interpretable Alignment with Sparse Autoencoders for Enhanced Reasoning Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lu_SegCompass_Exploring_Interpretable_Alignment_with_Sparse_Autoencoders_for_Enhanced_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_SegCompass_Exploring_Interpretable_Alignment_with_Sparse_Autoencoders_for_Enhanced_Reasoning_CVPR_2026_paper.pdf

## Abstract-backed summary

While large language models provide strong compositional reasoning, existing reasoning segmentation
pipelines fail to transparently connect this reasoning to visual perception. Current methods, such
as latent query alignment, are end-to-end yet opaque "black boxes". Conversely, textual localization
readout is merely readable, not truly interpretable, often functioning as an unconstrained post-hoc
step. To bridge this interpretability gap, we propose SegCompass, an end-to-end model that leverages
a Sparse Autoencoder (SAE) to forge an explicit, interpretable, and differentiable alignment
pathway. Given an image-instruction pair, SegCompass first generates a chain-of-thought (CoT) trace.
The core of our method is an SAE that maps both the CoT and visual tokens into a shared,
high-dimensional sparse concept space. A query codebook selects salient concepts from this space,
which are then spatially grounded by a slot mapper into a multi-slot heatmap that guides the final
mask decoder. The entire model is trained jointly, unifying reinforcement learning for the reasoning
path with standard segmentation supervision. This SAE-driven interface provides a "white-box"
connection that is significantly more traceable than latent queries and more coherent than textual
readouts. Extensive experiments on five challenging benchmarks demonstrate that SegCompass matches
or surpasses state-of-the-art performance. Crucially, our visual and quantitative analyses show a
strong correlation between the quality of the learned sparse concepts and final mask accuracy,
confirming that SegCompass achieves superior results through its enhanced and inspectable alignment.
Code is available at https://github.com/ZhenyuLU-Heliodore/SegCompass.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/reasoning-segmentation|Reasoning Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1391 - SegCompass - Exploring Interpretable Alignment with Sparse Autoencoders for Enhanced Reasoning Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lu, Zhenyu, Li, Liupeng, Wang, Jinpeng, Kang, Haoqian, Feng, Yan, Chen, Ke, Wang, Yaowei

