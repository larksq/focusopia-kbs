---
doc_type: short
full_text: sources/2650 - UniMERNet - A Universal Network for Real-World Mathematical Expression Recognition.md
---

# 2650. UniMERNet: A Universal Network for Real-World Mathematical Expression Recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** UniMERNet: A Universal Network for Real-World Mathematical Expression Recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gu_UniMERNet_A_Universal_Network_for_Real-World_Mathematical_Expression_Recognition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gu_UniMERNet_A_Universal_Network_for_Real-World_Mathematical_Expression_Recognition_CVPR_2026_paper.pdf

## Abstract-backed summary

This paper introduces UniMERNet, a high-accuracy, computation-efficient algorithm for Mathematical
Expression Recognition (MER) across diverse real-world scenarios. To facilitate UniMERNet's
training, we constructed UniMER-1M, a million-scale dataset whose unprecedented diversity endows the
model with robust generalization ability. Through in-depth analysis, we discover a distinctive
raster-scan pattern (left-to-right, top-to-bottom) in the attention distribution of Transformer
models for MER tasks, which closely aligns with human reading habits. Based on this key finding, we
design an innovative **Raster-Scan Attention** mechanism that employs a "horizontal-first,
vertical-second" sequential attention computation strategy. This approach not only successfully
reduces computational complexity from \mathcal O (NH^2W^2D) to \mathcal O (NHWD(H + W)) , but also
enables the model to capture long-range dependencies more efficiently, achieving recognition
performance comparable to global attention. Leveraging both UniMER-1M and our innovative attention
mechanism, UniMERNet achieves state-of-the-art performance across four real-world scenarios while
significantly reducing computational resources compared to global attention: over **1.2x** memory
savings during training, approximately **10x** memory reduction during inference, and **5x** speed
with slightly improved accuracy. All resources will be publicly released to advance MER research
further.

## Key concepts

- [[concepts/talking-head-synthesis|Talking Head Synthesis]]

## Source note

- [[sources/2650 - UniMERNet - A Universal Network for Real-World Mathematical Expression Recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gu, Zhuangcheng, Liang, Guang, Wang, Bin, Zhao, Zhiyuan, Zhang, Qintong, Li, Weijia, Xu, Chao, Zhang, Bo, Shi, Botian, Wu, Jiang, Zhang, Wentao, He, Conghui

