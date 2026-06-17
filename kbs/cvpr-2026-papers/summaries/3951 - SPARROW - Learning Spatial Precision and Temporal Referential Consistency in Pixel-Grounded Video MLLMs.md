---
doc_type: short
full_text: sources/3951 - SPARROW - Learning Spatial Precision and Temporal Referential Consistency in Pixel-Grounded Video MLLMs.md
---

# 3951. SPARROW: Learning Spatial Precision and Temporal Referential Consistency in Pixel-Grounded Video MLLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** SPARROW: Learning Spatial Precision and Temporal Referential Consistency in Pixel-Grounded Video MLLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Alansari_SPARROW_Learning_Spatial_Precision_and_Temporal_Referential_Consistency_in_Pixel-Grounded_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Alansari_SPARROW_Learning_Spatial_Precision_and_Temporal_Referential_Consistency_in_Pixel-Grounded_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal large language models (MLLMs) have advanced from image-level reasoning to pixel-level
grounding, but extending these capabilities to videos remains challenging as models must achieve
spatial precision and temporally consistent reference tracking. Existing video MLLMs often rely on a
static segmentation token ([SEG]) for frame-wise grounding, which provides semantics but lacks
temporal context, causing spatial drift, identity switches, and unstable initialization when objects
move or reappear. We introduce SPARROW, a pixel-grounded video MLLM that unifies spatial accuracy
and temporal stability through two key components: (i) Target-Specific Tracked Features (TSF), which
inject temporally aligned referent cues during training, and (ii) a dual-prompt design that decodes
box ([BOX]) and segmentation ([SEG]) tokens to fuse geometric priors with semantic grounding.
SPARROW is supported by a curated referential video dataset of 30,646 videos and 45,231 Q&A pairs
and operates end-to-end without external detectors via a class-agnostic SAM2-based proposer.
Integrated into three recent open-source video MLLMs (UniPixel, GLUS, and VideoGLaMM), SPARROW
delivers consistent gains across six benchmarks, improving up to +8.9 J&F on RVOS, +5 mIoU on visual
grounding, and +5.4 CLAIR on GCG. These results demonstrate that SPARROW substantially improves
referential stability, spatial precision, and temporal coherence in pixel-grounded video
understanding. Project page: https://risys-lab.github.io/SPARROW/

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/3951 - SPARROW - Learning Spatial Precision and Temporal Referential Consistency in Pixel-Grounded Video MLLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Alansari, Mohamad, Suryanto, Naufal, Velayudhan, Divya, Javed, Sajid, Werghi, Naoufel, Naseer, Muzammal

