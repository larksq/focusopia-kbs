---
doc_type: short
full_text: sources/0324 - ReMoRa - Multimodal Large Language Model based on Refined Motion Representation for Long-Video Understanding.md
---

# 0324. ReMoRa: Multimodal Large Language Model based on Refined Motion Representation for Long-Video Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** ReMoRa: Multimodal Large Language Model based on Refined Motion Representation for Long-Video Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yashima_ReMoRa_Multimodal_Large_Language_Model_based_on_Refined_Motion_Representation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yashima_ReMoRa_Multimodal_Large_Language_Model_based_on_Refined_Motion_Representation_CVPR_2026_paper.pdf

## Abstract-backed summary

While multimodal large language models (MLLMs) have shown remarkable success across a wide range of
tasks, long-form video understanding remains a significant challenge.In this study, we focus on
video understanding by MLLMs.This task is challenging because processing a full stream of RGB frames
is computationally intractable and highly redundant, as self-attention have quadratic complexity
with sequence length.In this paper, we propose ReMoRa, a video MLLM that processes videos by
operating directly on their compressed representations.A sparse set of RGB keyframes is retained for
appearance, while temporal dynamics are encoded as a motion representation, removing the need for
sequential RGB frames.These motion representations act as a compact proxy for optical flow,
capturing temporal dynamics without full frame decoding.To refine the noise and low fidelity of
block-based motions, we introduce a module to denoise and generate a fine-grained motion
representation.Furthermore, our model compresses these features in a way that scales linearly with
sequence length.We demonstrate the effectiveness of ReMoRa through extensive experiments across a
comprehensive suite of long-video understanding benchmarks.ReMoRa outperformed baseline methods on
multiple challenging benchmarks, including LongVideoBench, NExT-QA, and MLVU. Our project page is
available at https://remora-v1rcm.kinsta.page/.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-understanding|Video Understanding]]

## Source note

- [[sources/0324 - ReMoRa - Multimodal Large Language Model based on Refined Motion Representation for Long-Video Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yashima, Daichi, Kurita, Shuhei, Oda, Yusuke, Sugiura, Komei

