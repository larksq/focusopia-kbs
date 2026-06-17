---
doc_type: short
full_text: sources/2946 - Revisiting Model Stitching In the Foundation Model Era.md
---

# 2946. Revisiting Model Stitching In the Foundation Model Era

**Source type:** CVPR 2026 accepted paper
**Paper title:** Revisiting Model Stitching In the Foundation Model Era
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mai_Revisiting_Model_Stitching_In_the_Foundation_Model_Era_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mai_Revisiting_Model_Stitching_In_the_Foundation_Model_Era_CVPR_2026_paper.pdf

## Abstract-backed summary

Model stitching, connecting early layers of one model (source) to later layers of another (target)
via a light stitch layer, has served as a probe of representational compatibility. Prior work finds
that models trained on the same dataset remain stitchable (negligible accuracy drop) despite
different initializations or objectives. We revisit stitching for Vision Foundation Models (VFMs)
that vary in objectives, data, and modality (e.g., CLIP, DINOv2, SigLIP2) and ask: Are heterogeneous
VFMs stitchable? We introduce a systematic protocol spanning stitch positions, stitch layer
families, training losses, and downstream tasks. Three findings emerge. (1) Stitch layer training
matters: conventional approaches that match the intermediate features at the stitch position or
optimize the task loss end-to-end struggle to retain accuracy, especially at shallow stitch
positions. (2) With a simple feature-matching loss at the target model's penultimate layer,
heterogeneous VFMs become reliably stitchable across vision tasks. (3) For deep stitch positions,
the stitched model can significantly surpass either constituent model with a small inference
overhead (for the stitch layer). Building on these findings, we further propose the VFM Stitch Tree
(VST), which shares early layers across VFMs while retaining their later layers, yielding a
controllable accuracy-latency trade-off for multimodal LLMs that often leverage multiple VFMs. Taken
together, our study elevates stitching from a diagnostic probe to a practical recipe for integrating
complementary VFM strengths and pinpointing where their representations align or diverge.

## Key concepts

- [[concepts/feature-matching|Feature Matching]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/2946 - Revisiting Model Stitching In the Foundation Model Era]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mai, Zheda, Zhang, Ke, Wang, Fu-En, Wang, Zixiao Ken, Chen, Albert Y. C., Xia, Lu, Sun, Min, Chao, Wei-Lun, Kuo, Cheng-Hao

