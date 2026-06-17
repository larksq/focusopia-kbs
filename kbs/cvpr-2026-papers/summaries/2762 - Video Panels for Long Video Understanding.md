---
doc_type: short
full_text: sources/2762 - Video Panels for Long Video Understanding.md
---

# 2762. Video Panels for Long Video Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Video Panels for Long Video Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Doorenbos_Video_Panels_for_Long_Video_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Doorenbos_Video_Panels_for_Long_Video_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent Video-Language Models (VLMs) achieve promising results on long-video understanding, but their
performance still lags behind that achieved on tasks involving images or short videos. This has led
to great interest in improving the long context modeling of VLMs by introducing novel modules and
additional complexity. In this paper, we take a different approach: rather than fine-tuning VLMs
with the limited data available, we attempt to maximize the performance of existing models.To this
end, we propose a novel visual prompting strategy specifically designed for long-video
understanding. By combining multiple frames as panels into one image, we effectively trade off
spatial details for temporal resolution.Our approach is training-free, parameter-free, and
model-agnostic, and can be seamlessly integrated into existing VLMs.Extensive experiments on five
established benchmarks across a wide range of model architectures, sizes, and context windows
confirm the consistency of our approach. For the TimeScope (Long) dataset, which has the longest
videos, the accuracy for video question answering is improved by up to 19.4%. Overall, our method
raises the bar for long video understanding models. The code is available at
https://fedespu.github.io/Video-Panels.

## Key concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/video-language-understanding|Video-Language Understanding]]

## Source note

- [[sources/2762 - Video Panels for Long Video Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Doorenbos, Lars, Spurio, Federico, Gall, Juergen

