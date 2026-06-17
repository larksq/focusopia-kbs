---
doc_type: short
full_text: sources/1265 - Leveraging Vision-Language Models for Open-Vocabulary Instance Segmentation and Tracking.md
---

# 1265. Leveraging Vision-Language Models for Open-Vocabulary Instance Segmentation and Tracking

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Leveraging Vision-Language Models for Open-Vocabulary Instance Segmentation and Tracking
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2503.16538v2
- PDF: https://arxiv.org/pdf/2503.16538v2

## Abstract-backed summary

Vision-language models (VLMs) excel in visual understanding but often lack reliable grounding
capabilities and actionable inference rates. Integrating them with open-vocabulary object detection
(OVD), instance segmentation, and tracking leverages their strengths while mitigating these
drawbacks. We utilize VLM-generated structured descriptions to identify visible object instances,
collect application-relevant attributes, and inform an open-vocabulary detector to extract
corresponding bounding boxes that are passed to a video segmentation model providing segmentation
masks and tracking. Once initialized, this model directly extracts segmentation masks, processing
image streams in real time with minimal computational overhead. Tracks can be updated online as
needed by generating new structured descriptions and detections. This combines the descriptive power
of VLMs with the grounding capability of OVD and the pixel-level understanding and speed of video
segmentation. Our evaluation across datasets and robotics platforms demonstrates the broad
applicability of this approach, showcasing its ability to extract task-specific attributes from
non-standard objects in dynamic environments. Code, data, videos, and benchmarks are available at
https://vlm-gist.github.io

## Key concepts

- [[concepts/dynamic-environments|Dynamic Environments]]
- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]
- [[concepts/open-vocabulary|Open Vocabulary]]

## Source note

- [[sources/1265 - Leveraging Vision-Language Models for Open-Vocabulary Instance Segmentation and Tracking]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Bastian Pätzold, Jan Nogga, Sven Behnke

