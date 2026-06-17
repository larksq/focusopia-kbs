---
doc_type: short
full_text: sources/0460 - OTAS - Open-Vocabulary Token Alignment for Outdoor Segmentation.md
---

# 0460. OTAS: Open-Vocabulary Token Alignment for Outdoor Segmentation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** OTAS: Open-Vocabulary Token Alignment for Outdoor Segmentation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2507.08851v2
- PDF: https://arxiv.org/pdf/2507.08851v2

## Abstract-backed summary

Understanding open-world semantics is critical for robotic planning and control, particularly in
unstructured outdoor environments. Existing vision-language mapping approaches typically rely on
object-centric segmentation priors, which often fail outdoors due to semantic ambiguities and
indistinct class boundaries. We propose OTAS - an Open-vocabulary Token Alignment method for outdoor
Segmentation. OTAS addresses the limitations of open-vocabulary segmentation models by extracting
semantic structure directly from the output tokens of pre-trained vision models. By clustering
semantically similar structures across single and multiple views and grounding them in language,
OTAS reconstructs a geometrically consistent feature field that supports open-vocabulary
segmentation queries. Our method operates in a zero-shot manner, without scene-specific fine-tuning,
and achieves real-time performance of up to ~17 fps. On the Off-Road Freespace Detection dataset,
OTAS yields a modest IoU improvement over fine-tuned and open-vocabulary 2D segmentation baselines.
In 3D segmentation on TartanAir, it achieves up to a 151% relative IoU improvement compared to
existing open-vocabulary mapping methods. Real-world reconstructions further demonstrate OTAS'
applicability to robotic deployment. Code and a ROS 2 node are available at
https://otas-segmentation.github.io/.

## Key concepts

- [[concepts/approaches-typically|Approaches Typically]]
- [[concepts/open-vocabulary|Open Vocabulary]]
- [[concepts/open-world|Open World]]
- [[concepts/outdoor-environments|Outdoor Environments]]

## Source note

- [[sources/0460 - OTAS - Open-Vocabulary Token Alignment for Outdoor Segmentation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Simon Schwaiger, Stefan Thalhammer, Wilfried Wöber, Gerald Steinbauer-Wagner

