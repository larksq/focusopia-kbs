---
doc_type: source
venue: CVPR 2026
paper_index: 1512
---

# 1512. Time Blindness: Why Video-Language Models Can't See What Humans Can?

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Upadhyay_Time_Blindness_Why_Video-Language_Models_Cant_See_What_Humans_Can_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Upadhyay_Time_Blindness_Why_Video-Language_Models_Cant_See_What_Humans_Can_CVPR_2026_paper.pdf
- Authors: Upadhyay, Ujjwal, Ranjan, Mukul, Shen, Zhiqiang, Elhoseiny, Mohamed
- Local PDF: not downloaded

## Linked summary

- [[summaries/1512 - Time Blindness - Why Video-Language Models Can't See What Humans Can?]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/video-language-understanding|Video-Language Understanding]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Recent advances in vision-language models (VLMs) have made impressive strides in understanding
spatio-temporal relationships in videos. However, when spatial information is obscured, these models
struggle to capture purely temporal patterns. We introduce SpookyBench, a benchmark where
information is encoded solely in temporal sequences of noise-like frames, mirroring natural
phenomena from biological signaling to covert communication. Interestingly, while humans can
recognize shapes, text, and patterns in these sequences with over 98% accuracy, state-of-the-art
VLMs achieve 0% accuracy. This highlights a critical limitation: an over-reliance on frame-level
spatial features and an inability to extract meaning from temporal cues. Overcoming this limitation
will require novel architectures or training paradigms that decouple spatial dependencies from
temporal processing. Our systematic analysis shows that this issue persists across model scales and
architectures. We release SpookyBench to catalyze research in temporal pattern recognition and
bridge the gap between human and machine video understanding. Dataset and code are available on the
project website.

