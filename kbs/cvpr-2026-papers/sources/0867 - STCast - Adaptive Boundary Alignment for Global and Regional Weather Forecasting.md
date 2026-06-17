---
doc_type: source
venue: CVPR 2026
paper_index: 867
---

# 0867. STCast: Adaptive Boundary Alignment for Global and Regional Weather Forecasting

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_STCast_Adaptive_Boundary_Alignment_for_Global_and_Regional_Weather_Forecasting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_STCast_Adaptive_Boundary_Alignment_for_Global_and_Regional_Weather_Forecasting_CVPR_2026_paper.pdf
- Authors: Chen, Hao, Han, Tao, Zhang, Jie, Guo, Song, Bai, Lei
- Local PDF: not downloaded

## Linked summary

- [[summaries/0867 - STCast - Adaptive Boundary Alignment for Global and Regional Weather Forecasting]]

## Concepts

- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/trajectory-prediction|Trajectory Prediction]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Abstract

To gain finer regional forecasts, many works have explored the regional integration from the global
atmosphere, e.g., by solving boundary equations in physics-based methods or cropping regions from
global forecasts in data-driven methods. However, the effectiveness of these methods is often
constrained by static and imprecise regional boundaries, resulting in poor generalization ability.
To address this issue, we propose Spatial-Temporal Weather Forecasting (STCast), a novel AI-driven
framework for adaptive regional boundary optimization and dynamic monthly forecast allocation.
Specifically, our approach employs a Spatial-Aligned Attention (SAA) mechanism, which aligns global
and regional spatial distributions to initialize boundaries and adaptively refines them based on
attention-derived alignment patterns. Furthermore, we design a Temporal Mixture-of-Experts (TMoE)
module, where atmospheric variables from distinct months are dynamically routed to specialized
experts using a discrete Gaussian distribution, enhancing the model's ability to capture temporal
patterns. Beyond global and regional forecasting, STCast is evaluated on extreme event prediction
and ensemble forecasting. Experimental results demonstrate consistent superiority over other methods
across all four tasks. Code: https://github.com/chenhao-zju/STCast

