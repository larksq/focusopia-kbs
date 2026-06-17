---
doc_type: short
full_text: sources/2048 - Sky2Ground - A Benchmark for Site Modeling under Varying Altitude.md
---

# 2048. Sky2Ground: A Benchmark for Site Modeling under Varying Altitude

**Source type:** CVPR 2026 accepted paper
**Paper title:** Sky2Ground: A Benchmark for Site Modeling under Varying Altitude
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Sky2Ground_A_Benchmark_for_Site_Modeling_under_Varying_Altitude_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Sky2Ground_A_Benchmark_for_Site_Modeling_under_Varying_Altitude_CVPR_2026_paper.pdf

## Abstract-backed summary

In this work, we propose the problem of localizing cameras and producing renders of a scene, given
multiple images captured from ground/aerial/satellite viewpoints. We introduce a dataset called
Sky2Ground, which contains synthetic/real images across all 3 viewpoints, along with camera
parameters, and dense depth-maps/surface-normals. Recent works have shown that transformer-based
nets like VGGT are capable of inferring scene-parameters in a single-forward pass. However, we
formally reveal that simply fine-tuning such models reduces performance, and can't be solved simply
by bruteforce-scaling. We find the culprit to be satellite images, which inject too much noise
during the learning process. Therefore, we propose SkyNet to enable learning using satellite-images.
SkyNet is a two-stream neural-net, with one stream explicitly processing satellite, and another
processing all modalities together.We propose a restricted-attention mechanism, termed as
`Masked-Satellite-Attention' which prevents ground/aerial images from interacting with satellite
images. Further, our SkyNet is optimized with strategies inspired from curriculum-learning: sampling
cameras which are far-away from each other during training. Extensive experiments on our Sky2Earth
dataset reveal that SkyNet outperforms existing methods by 23% in terms of absolute performance. Our
dataset, and code shall be made publicly available on huggingface.

## Key concepts

- [[concepts/geo-localization|Geo-Localization]]

## Source note

- [[sources/2048 - Sky2Ground - A Benchmark for Site Modeling under Varying Altitude]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Zengyan, Mitra, Sirshapan, Modi, Rajat, Lim, Hui, Rawat, Yogesh

