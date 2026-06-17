---
doc_type: source
venue: CVPR 2026
paper_index: 756
---

# 0756. Towards Photorealistic and Efficient Bokeh Rendering via Diffusion Framework

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_Towards_Photorealistic_and_Efficient_Bokeh_Rendering_via_Diffusion_Framework_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_Towards_Photorealistic_and_Efficient_Bokeh_Rendering_via_Diffusion_Framework_CVPR_2026_paper.pdf
- Authors: Shi, Linxiao, Zheng, Siming, Wang, Zerong, Zhang, Hao, Chen, Jinwei, Li, Bo, Chen, Shifeng, Jiang, Peng-Tao
- Local PDF: not downloaded

## Linked summary

- [[summaries/0756 - Towards Photorealistic and Efficient Bokeh Rendering via Diffusion Framework]]

## Concepts

- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Existing mobile devices are constrained by compact optical designs, such as small apertures, which
make it difficult to produce natural, optically realistic bokeh effects. Although recent
learning-based methods have shown promising results, they still struggle with photos captured under
high digital zoom levels, which often suffer from reduced resolution and loss of fine details. A
naive solution is to enhance image quality before applying bokeh rendering, yet this two-stage
pipeline reduces efficiency and introduces unnecessary error accumulation. To overcome these
limitations, we propose MagicBokeh, a unified diffusion-based framework designed for high-quality
and efficient bokeh rendering. Through an alternative training strategy and a focus-aware masked
attention mechanism, our method jointly optimizes bokeh rendering and super-resolution,
substantially improving both controllability and visual fidelity. Furthermore, we introduce
degradation-aware depth module to enable more accurate depth estimation from low-quality inputs.
Experimental results demonstrate that MagicBokeh efficiently produces photorealistic bokeh effects,
particularly on real-world low-resolution images, paving the way for future advancements in bokeh
rendering. Our code and models are available at this \href
https://github.com/vivoCameraResearch/MagicBokeh url .

