---
doc_type: short
full_text: sources/2577 - Compressed-Domain-Aware Online Video Super-Resolution.md
---

# 2577. Compressed-Domain-Aware Online Video Super-Resolution

**Source type:** CVPR 2026 accepted paper
**Paper title:** Compressed-Domain-Aware Online Video Super-Resolution
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Compressed-Domain-Aware_Online_Video_Super-Resolution_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Compressed-Domain-Aware_Online_Video_Super-Resolution_CVPR_2026_paper.pdf

## Abstract-backed summary

In bandwidth-limited online video streaming, videos are usually downsampled and compressed. Although
recent online video super-resolution (online VSR) approaches achieve promising results, they are
still compute-intensive and fall short of real-time processing at higher resolutions, due to complex
motion estimation for alignment and redundant processing of consecutive frames. To address these
issues, we propose a compressed-domain-aware network (CDA-VSR) for online VSR, which utilizes
compressed-domain information, including motion vectors, residual maps, and frame types to balance
quality and efficiency. Specifically, we propose a motion-vector-guided deformable alignment module
that uses motion vectors for coarse warping and learns only local residual offsets for fine-tuned
adjustments, thereby maintaining accuracy while reducing computation. Then, we utilize a residual
map gated fusion module to derive spatial weights from residual maps, suppressing mismatched regions
and emphasizing reliable details. Further, we design a frame-type-aware reconstruction module for
adaptive compute allocation across frame types, balancing accuracy and efficiency. On the REDS4
dataset, our CDA-VSR surpasses the state-of-the-art method TMP, with a maximum PSNR improvement of
0.13 dB while delivering more than double the inference speed. The code will be released at
https://github.com/sspBIT/CDA-VSR.

## Key concepts

- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]

## Source note

- [[sources/2577 - Compressed-Domain-Aware Online Video Super-Resolution]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Yuhang, Li, Hai, Hou, Shujuan, Dong, Zhetao, Yang, Xiaoyao

