---
doc_type: short
full_text: sources/2174 - VirtueBench - Evaluating Trustworthiness under Uncertainty in Long Video Understanding.md
---

# 2174. VirtueBench: Evaluating Trustworthiness under Uncertainty in Long Video Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** VirtueBench: Evaluating Trustworthiness under Uncertainty in Long Video Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_VirtueBench_Evaluating_Trustworthiness_under_Uncertainty_in_Long_Video_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_VirtueBench_Evaluating_Trustworthiness_under_Uncertainty_in_Long_Video_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent Vision-Language Models (VLMs) have made remarkable progress in multimodal understanding
tasks, yet their evaluation on long video understanding remains unreliable. Due to limited frame
inputs, key frames necessary for answering the question may be missing from the model's input.
However, models that truthfully refuse to answer under such uncertainty are marked as incorrect,
while those that guess may coincidentally produce the correct answer and thus obtain deceptively
higher accuracy, leading to misleading evaluation results and encouraging models to guess rather
than respond honestly. To address this issue, we introduce VirtueBench, a benchmark explicitly
designed to assess model trustworthiness under uncertainty. VirtueBench constructs multiple
frame-sampling levels for each video and provides ground truths that distinguish between answerable
and unanswerable cases. Evaluations on 25 open-source and commercial VLMs reveal distinct refusal
behaviors across different model families, with refusal accuracy ranging from over 70% in the best
models to nearly 0% in the worst. Moreover, most models exhibit a substantial drop in refusal when
the prompt does not explicitly require them to do so. These findings highlight the need for
developing trustworthy VLMs for multimodal understanding, guided by benchmarks and leaderboards that
emphasize reliability and trustworthiness.

## Key concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/video-language-understanding|Video-Language Understanding]]

## Source note

- [[sources/2174 - VirtueBench - Evaluating Trustworthiness under Uncertainty in Long Video Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yu, Xueqing, Li, Bohan, Li, Yan, Yang, Zhenheng

