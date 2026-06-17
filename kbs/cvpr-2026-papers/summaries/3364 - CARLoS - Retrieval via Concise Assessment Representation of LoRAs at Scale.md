---
doc_type: short
full_text: sources/3364 - CARLoS - Retrieval via Concise Assessment Representation of LoRAs at Scale.md
---

# 3364. CARLoS: Retrieval via Concise Assessment Representation of LoRAs at Scale

**Source type:** CVPR 2026 accepted paper
**Paper title:** CARLoS: Retrieval via Concise Assessment Representation of LoRAs at Scale
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sarfaty_CARLoS_Retrieval_via_Concise_Assessment_Representation_of_LoRAs_at_Scale_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sarfaty_CARLoS_Retrieval_via_Concise_Assessment_Representation_of_LoRAs_at_Scale_CVPR_2026_paper.pdf

## Abstract-backed summary

The rapid proliferation of generative components, such as LoRAs, has created a vast but unstructured
ecosystem. Existing discovery methods depend on unreliable user descriptions or biased popularity
metrics, hindering usability. We present CARLoS, a large-scale framework for characterizing LoRAs
without requiring additional metadata. Analyzing over 650 LoRAs, we employ them in image generation
over a variety of prompts and seeds, as a credible way to assess their behavior. Using CLIP
embeddings and their difference to a base-model generation, we concisely define a three-part
representation: Direction, defining semantic shift; Strength, quantifying the significance of the
effect; and Consistency, quantifying how stable the effect is. Using these representations, we
develop an efficient retrieval framework that semantically matches textual queries to relevant LoRAs
while filtering overly strong or unstable ones, outperforming textual baselines in automated and
human evaluations. While retrieval is our primary focus, the same representation also supports
analyses linking Strength and Consistency to legal notions of substantiality and volition, key
considerations in copyright, positioning CARLoS as a practical system with broader relevance for
LoRA analysis.

## Key concepts

- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]

## Source note

- [[sources/3364 - CARLoS - Retrieval via Concise Assessment Representation of LoRAs at Scale]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sarfaty, Shahar, Haviv, Adi, Hacohen, Uri, Elkin-Koren, Niva, Livni, Roi, Bermano, Amit H.

