---
doc_type: short
full_text: sources/0545 - Aligning What Vision-Language Models See and Perceive with Adaptive Information Flow.md
---

# 0545. Aligning What Vision-Language Models See and Perceive with Adaptive Information Flow

**Source type:** CVPR 2026 accepted paper
**Paper title:** Aligning What Vision-Language Models See and Perceive with Adaptive Information Flow
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Aligning_What_Vision-Language_Models_See_and_Perceive_with_Adaptive_Information_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Aligning_What_Vision-Language_Models_See_and_Perceive_with_Adaptive_Information_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language Models (VLMs) have demonstrated strong capability in a wide range of tasks such as
visual recognition, document parsing, and visual grounding. Nevertheless, recent work shows that
while VLMs often manage to capture the correct image region corresponding to the question, they do
not necessarily produce the correct answers. In this work, we demonstrate that this misalignment
could be attributed to suboptimal information flow within VLMs, where text tokens distribute too
much attention to irrelevant visual tokens, leading to incorrect answers. Based on the observation,
we show that modulating the information flow during inference can improve the perception capability
of VLMs. The idea is that text tokens should only be associated with important visual tokens during
decoding, eliminating the interference of irrelevant regions. To achieve this, we propose a token
dynamics-based method to determine the importance of visual tokens, where visual tokens that exhibit
distinct activation patterns during different decoding stages are viewed as important. We apply our
approach to representative open-source VLMs and evaluate on various datasets, including visual
question answering, visual grounding and counting, optical character recognition, and object
hallucination. The results show that our approach significantly improves the performance of
baselines. Project page: https://cxliu0.github.io/AIF/.

## Key concepts

- [[concepts/document-understanding|Document Understanding]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/0545 - Aligning What Vision-Language Models See and Perceive with Adaptive Information Flow]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Chengxin, Choi, Wonseok, Zhang, Chenshuang, Oh, Tae-Hyun

