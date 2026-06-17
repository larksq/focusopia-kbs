---
doc_type: short
full_text: sources/2365 - AXG-Reasoner - Error Detection and Explanation in Long Task Videos with Vision-Language Models.md
---

# 2365. AXG-Reasoner: Error Detection and Explanation in Long Task Videos with Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** AXG-Reasoner: Error Detection and Explanation in Long Task Videos with Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_AXG-Reasoner_Error_Detection_and_Explanation_in_Long_Task_Videos_with_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_AXG-Reasoner_Error_Detection_and_Explanation_in_Long_Task_Videos_with_CVPR_2026_paper.pdf

## Abstract-backed summary

Virtual task assistants must recognize and explain users' mistakes to provide effective and
corrective guidance. In this paper, we address the problem of error reasoning in long task videos,
which is to detect and explain errors. Although recent Vision-Language Models (VLMs) demonstrate
strong capabilities in visual question answering, they struggle to attend to the sparse
spatiotemporal cues associated with errors in long task videos. We introduce an error reasoning
framework, AXG-Reasoner, that leverages a frozen VLM in conjunction with a proposed Action eXecution
Graph (AXG) and a temporal action segmentation (TAS) model, obtained and learned from normal
(error-free) videos. To enable VLMs to attend to the sparse spatiotemporal cues associated with
errors, we decompose each action segment of the video, obtained by TAS, into a sequence of
fine-grained subactions by aligning it with the AXG. For each subaction segment, we query the VLM
using a small number of keyframes and enhanced prompts to detect and explain errors, enabling data
efficiency. To avoid costly manual subaction annotations, we develop a method to automatically
construct AXG from training videos using foundation models. Extensive experiments on EgoPER and
CaptainCook4D show that our method consistently improves over VLM baselines in error explanation by
effectively identifying spatiotemporal cues and achieves state-of-the-art performance in error
detection.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2365 - AXG-Reasoner - Error Detection and Explanation in Long Task Videos with Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Shih-Po, Elhamifar, Ehsan

