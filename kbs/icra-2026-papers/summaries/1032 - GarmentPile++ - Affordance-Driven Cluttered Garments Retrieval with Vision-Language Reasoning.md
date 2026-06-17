---
doc_type: short
full_text: sources/1032 - GarmentPile++ - Affordance-Driven Cluttered Garments Retrieval with Vision-Language Reasoning.md
---

# 1032. GarmentPile++: Affordance-Driven Cluttered Garments Retrieval with Vision-Language Reasoning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** GarmentPile++: Affordance-Driven Cluttered Garments Retrieval with Vision-Language Reasoning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.04158v1
- PDF: https://arxiv.org/pdf/2603.04158v1

## Abstract-backed summary

Garment manipulation has attracted increasing attention due to its critical role in home-assistant
robotics. However, the majority of existing garment manipulation works assume an initial state
consisting of only one garment, while piled garments are far more common in real-world settings. To
bridge this gap, we propose a novel garment retrieval pipeline that can not only follow language
instruction to execute safe and clean retrieval but also guarantee exactly one garment is retrieved
per attempt, establishing a robust foundation for the execution of downstream tasks (e.g., folding,
hanging, wearing). Our pipeline seamlessly integrates vision-language reasoning with visual
affordance perception, fully leveraging the high-level reasoning and planning capabilities of VLMs
alongside the generalization power of visual affordance for low-level actions. To enhance the VLM's
comprehensive awareness of each garment's state within a garment pile, we employ visual segmentation
model (SAM2) to execute object segmentation on the garment pile for aiding VLM-based reasoning with
sufficient visual cues. A mask fine-tuning mechanism is further integrated to address scenarios
where the initial segmentation results are suboptimal. In addition, a dual-arm cooperation framework
is deployed to address cases involving large or long garments, as well as excessive garment sagging
caused by incorrect grasping point determination, both of which are strenuous for a single arm to
handle. The effectiveness of our pipeline are consistently demonstrated across diverse tasks and
varying scenarios in both real-world and simulation environments. Project page:
https://garmentpile2.github.io/.

## Key concepts

- [[concepts/cluttered-environments|Cluttered Environments]]
- [[concepts/downstream-tasks|Downstream Tasks]]
- [[concepts/fine-tuning|Fine Tuning]]
- [[concepts/high-level|High Level]]

## Source note

- [[sources/1032 - GarmentPile++ - Affordance-Driven Cluttered Garments Retrieval with Vision-Language Reasoning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Mingleyang Li, Yuran Wang, Yue Chen, Tianxing Chen, Jiaqi Liang, Zishun Shen, Haoran Lu, Ruihai Wu, Hao Dong

