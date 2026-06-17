---
doc_type: short
full_text: sources/0391 - OmniZip - Audio-Guided Dynamic Token Compression for Fast Omnimodal Large Language Models.md
---

# 0391. OmniZip: Audio-Guided Dynamic Token Compression for Fast Omnimodal Large Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** OmniZip: Audio-Guided Dynamic Token Compression for Fast Omnimodal Large Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tao_OmniZip_Audio-Guided_Dynamic_Token_Compression_for_Fast_Omnimodal_Large_Language_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tao_OmniZip_Audio-Guided_Dynamic_Token_Compression_for_Fast_Omnimodal_Large_Language_CVPR_2026_paper.pdf

## Abstract-backed summary

Omnimodal large language models (OmniLLMs) have attracted increasing research attention of late
towards unified audio-video understanding. However, the high computational cost of processing longer
joint audio-video token sequences has become a key bottleneck. Existing token compression methods
have not addressed the emerging need to jointly compress multimodal tokens. To bridge this gap, we
present OmniZip, a training-free, audio-guided audio-visual token-compression framework that
optimizes multimodal token representation and accelerates model inference. Specifically, OmniZip
first identifies salient audio tokens, then computes an audio retention score for each time group to
capture information density, thereby dynamically guiding video token pruning and preserving cues
from audio anchors enhanced by cross-modal similarity. For each time window, OmniZip compresses the
video tokens using an interleaved spatio-temporal scheme. Extensive results demonstrate the merits
of OmniZip: it achieves a 3.42x inference speedup and a 1.4x memory reduction over other
top-performing counterparts, while maintaining the performance of OmniLLMs without training.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/visual-token-compression|Visual Token Compression]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/0391 - OmniZip - Audio-Guided Dynamic Token Compression for Fast Omnimodal Large Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tao, Keda, Shao, Kele, Yu, Bohan, Wang, Weiqiang, Liu, Jian, Wang, Huan

