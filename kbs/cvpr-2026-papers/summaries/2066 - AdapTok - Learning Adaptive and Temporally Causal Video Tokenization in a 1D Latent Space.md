---
doc_type: short
full_text: sources/2066 - AdapTok - Learning Adaptive and Temporally Causal Video Tokenization in a 1D Latent Space.md
---

# 2066. AdapTok: Learning Adaptive and Temporally Causal Video Tokenization in a 1D Latent Space

**Source type:** CVPR 2026 accepted paper
**Paper title:** AdapTok: Learning Adaptive and Temporally Causal Video Tokenization in a 1D Latent Space
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_AdapTok_Learning_Adaptive_and_Temporally_Causal_Video_Tokenization_in_a_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_AdapTok_Learning_Adaptive_and_Temporally_Causal_Video_Tokenization_in_a_CVPR_2026_paper.pdf

## Abstract-backed summary

We propose AdapTok, an adaptive temporal causal video tokenizer that can flexibly allocate tokens
for different frames based on video content. AdapTok is equipped with a block-wise masking strategy
that randomly drops tail tokens of each block during training, and a block causal scorer to predict
the reconstruction quality of video frames using different numbers of tokens. During inference, an
adaptive token allocation strategy based on integer linear programming is further proposed to adjust
token usage given predicted scores. Such design allows for sample-wise, content-aware, and
temporally dynamic token allocation under a controllable overall budget. Extensive experiments for
video reconstruction and generation on UCF-101 and Kinetics-600 demonstrate the effectiveness of our
approach. Without additional image data, AdapTok consistently improves reconstruction quality and
generation performance under different token budgets, allowing for more scalable and token-efficient
generative video modeling.

## Key concepts

- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2066 - AdapTok - Learning Adaptive and Temporally Causal Video Tokenization in a 1D Latent Space]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Yan, Tian, Changyao, Xia, Renqiu, Liao, Ning, Guo, Weiwei, Li, Hongsheng, Dai, Jifeng, Li, Hao, Yang, Xue

