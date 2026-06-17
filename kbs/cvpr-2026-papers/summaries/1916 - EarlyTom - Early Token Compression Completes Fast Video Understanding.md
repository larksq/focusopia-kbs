---
doc_type: short
full_text: sources/1916 - EarlyTom - Early Token Compression Completes Fast Video Understanding.md
---

# 1916. EarlyTom: Early Token Compression Completes Fast Video Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** EarlyTom: Early Token Compression Completes Fast Video Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_EarlyTom_Early_Token_Compression_Completes_Fast_Video_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_EarlyTom_Early_Token_Compression_Completes_Fast_Video_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Video large language models (Video-LLMs) have demonstrated strong capabilities in video
understanding tasks. However, their practical deployment is still hindered by the inefficiency
introduced by processing massive amounts of visual tokens. Although recent approaches achieve
extremely low token retention ratios while maintaining accuracy comparable to full-token baselines,
most of them perform compression only at the late stage of prefilling, leaving the efficiency of the
vision encoder unoptimized. In this paper, we first show that vision encoding contributes a large
portion to the time-to-first-token (TTFT). Therefore, instead of compressing visual tokens only
after the vision encoder, performing compression inside the encoder still leaves substantial room
for exploration. Based on this insight, we propose EarlyTom, a training-free token compression
framework that performs early-stage visual token compression inside the vision encoder, enabling
significantly better TTFT reduction and higher throughput. In addition, we introduce a decoupled
spatial token selection strategy that improves the overall compression effectiveness. EarlyTom
reduces TTFT by up to 2.65x and FLOPs by up to 61% on a single NVIDIA A100 GPU for the
LLaVA-OneVision-7B model, while maintaining accuracy comparable to the full-token baseline. These
improvements substantially enhance the practicality of deploying Video-LLMs in real-world production
scenarios.

## Key concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/visual-token-compression|Visual Token Compression]]

## Source note

- [[sources/1916 - EarlyTom - Early Token Compression Completes Fast Video Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Hesong, Jin, Xin, Lu, Lu, Li, Chenhaowen, Chen, Jian, Liu, Qiang, Wang, Huan

