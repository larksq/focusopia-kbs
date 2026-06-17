---
doc_type: short
full_text: sources/3339 - Progressive Supernet Training for Efficient Visual Autoregressive Modeling.md
---

# 3339. Progressive Supernet Training for Efficient Visual Autoregressive Modeling

**Source type:** CVPR 2026 accepted paper
**Paper title:** Progressive Supernet Training for Efficient Visual Autoregressive Modeling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Progressive_Supernet_Training_for_Efficient_Visual_Autoregressive_Modeling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Progressive_Supernet_Training_for_Efficient_Visual_Autoregressive_Modeling_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual Autoregressive (VAR) models have demonstrated competitive performance with diffusion models
in image generation by adopting a "next-scale" prediction paradigm that significantly reduces
inference steps. However, VAR's progressive multi-scale generation leads to severe memory overhead
due to KV cache accumulation across all scales, limiting practical deployment. Existing solutions
either require training and deploying multiple specialized models or sacrifice generation quality.We
observe a critical scale-depth asymmetric dependency in VAR: small scales (low-resolution tokens)
are highly sensitive to network depth and require deep layers to capture global semantic
information, while large scales (high-resolution tokens) exhibit remarkable robustness to depth
reduction.Motivated by this insight, we propose VARiant, a unified supernet framework that enables
dynamic depth adjustment within a single model through parameter sharing. Our approach employs an
even-spacing layer selection strategy to construct quality-preserving subnetworks, and introduces a
dynamic-ratio progressive training strategy that gradually transitions from joint optimization (full
network to subnetwork ratio 2:8) to subnetwork optimization (ratio 10:0), effectively resolving the
inherent optimization conflicts between full network and subnetworks in supernet training.Extensive
experiments on ImageNet demonstrate that our method achieves Pareto-optimal trade-offs between
generation quality and inference efficiency: by using full depth (30 layers) for the first 7 scales
and a 16-layer subnetwork (50% depth) for subsequent scales, we obtain 50% cache reduction and 1.8x
inference speedup with minimal quality loss (FID increases by only 0.3).Unlike approaches requiring
deployment of multiple models, our single-model solution eliminates deployment complexity, supports
zero-cost runtime depth switching, and seamlessly integrates into standard transformer inference
frameworks, making it highly practical for resource-constrained scenarios.

## Key concepts

- [[concepts/autoregressive-generation|Autoregressive Generation]]
- [[concepts/autoregressive-image-generation|Autoregressive Image Generation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/visual-autoregressive-models|Visual Autoregressive Models]]

## Source note

- [[sources/3339 - Progressive Supernet Training for Efficient Visual Autoregressive Modeling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Xiaoyue, Shi, Yuling, Li, Kaiyuan, Wang, Huandong, Li, Yong, Gu, Xiaodong, Chen, Xinlei, Lin, Mingbao

