---
doc_type: short
full_text: sources/1209 - Real-Time Neural Video Compression with Unified Intra and Inter Coding.md
---

# 1209. Real-Time Neural Video Compression with Unified Intra and Inter Coding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Real-Time Neural Video Compression with Unified Intra and Inter Coding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiang_Real-Time_Neural_Video_Compression_with_Unified_Intra_and_Inter_Coding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiang_Real-Time_Neural_Video_Compression_with_Unified_Intra_and_Inter_Coding_CVPR_2026_paper.pdf

## Abstract-backed summary

Neural video compression (NVC) technologies have advanced rapidly in recent years, yielding
state-of-the-art schemes such as DCVC-RT that offer superior compression efficiency to H.266/VVC and
real-time encoding/decoding capabilities. Nonetheless, existing NVC schemes have several
limitations, including inefficiency in dealing with disocclusion and new content, interframe error
propagation and accumulation, among others. To eliminate these limitations, we borrow the idea from
classic video coding schemes, which allow intra coding within inter-coded frames. With the intra
coding tool enabled, disocclusion and new content are properly handled, and interframe error
propagation is naturally intercepted without the need for manual refresh mechanisms. We present an
NVC framework with unified intra and inter coding, where every frame is processed by a single model
that is trained to perform intra/inter coding adaptively. Moreover, we propose a simultaneous
two-frame compression design to exploit interframe redundancy not only forwardly but also
backwardly. Experimental results show that our scheme outperforms DCVC-RT by an average of 12.1%
BD-rate reduction, delivers more stable bitrate and quality per frame, and retains real-time
encoding/decoding performances. The codes are available at https://github.com/ihuixiang/UIIC.

## Key concepts

- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/model-quantization|Model Quantization]]
- [[concepts/neural-video-compression|Neural Video Compression]]
- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/1209 - Real-Time Neural Video Compression with Unified Intra and Inter Coding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiang, Hui, Bian, Yifan, Li, Li, Wu, Jingran, Zhang, Xianguo, Liu, Dong

