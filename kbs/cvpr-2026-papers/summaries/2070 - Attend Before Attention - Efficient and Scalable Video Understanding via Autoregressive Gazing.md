---
doc_type: short
full_text: sources/2070 - Attend Before Attention - Efficient and Scalable Video Understanding via Autoregressive Gazing.md
---

# 2070. Attend Before Attention: Efficient and Scalable Video Understanding via Autoregressive Gazing

**Source type:** CVPR 2026 accepted paper
**Paper title:** Attend Before Attention: Efficient and Scalable Video Understanding via Autoregressive Gazing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_Attend_Before_Attention_Efficient_and_Scalable_Video_Understanding_via_Autoregressive_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_Attend_Before_Attention_Efficient_and_Scalable_Video_Understanding_via_Autoregressive_CVPR_2026_paper.pdf

## Abstract-backed summary

Multi-modal large language models (MLLMs) have advanced general-purpose video understanding but
struggle with long, high-resolution videos---they process every pixel equally in their vision
transformers (ViTs) or LLMs despite significant spatiotemporal redundancy. We introduce AutoGaze, a
lightweight module that removes redundant patches before processed by a ViT or an MLLM. Trained with
next-token prediction and reinforcement learning, AutoGaze autoregressively selects a minimal set of
multi-scale patches that reconstructs the video within a user-specified error threshold, eliminating
redundancy while preserving information. Empirically, AutoGaze reduces visual tokens by 4x-100x and
accelerates ViTs and MLLMs by up to 19x, scaling MLLMs to 1K-frame 4K-resolution videos and
achieving superior results on video benchmarks (e.g., 67.0% on VideoMME). Furthermore, we introduce
HLVid: the first high-resolution, long-form video QA benchmark with 5-minute 4K-resolution videos,
where an MLLM scaled with AutoGaze improves over the baseline by 10.1% and outperforms the previous
best MLLM by 4.5%. Project page: https://autogaze.github.io/.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-understanding|Video Understanding]]

## Source note

- [[sources/2070 - Attend Before Attention - Efficient and Scalable Video Understanding via Autoregressive Gazing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shi, Baifeng, Fu, Stephanie, Lian, Long, Ye, Hanrong, Eigen, David, Reite, Aaron, Kautz, Jan, Li, Boyi, Chan, David M., Darrell, Trevor, Molchanov, Pavlo, Yin, Hongxu

