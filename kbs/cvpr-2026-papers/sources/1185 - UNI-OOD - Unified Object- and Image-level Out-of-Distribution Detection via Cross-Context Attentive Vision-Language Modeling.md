---
doc_type: source
venue: CVPR 2026
paper_index: 1185
---

# 1185. UNI-OOD: Unified Object- and Image-level Out-of-Distribution Detection via Cross-Context Attentive Vision-Language Modeling

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_UNI-OOD_Unified_Object-_and_Image-level_Out-of-Distribution_Detection_via_Cross-Context_Attentive_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_UNI-OOD_Unified_Object-_and_Image-level_Out-of-Distribution_Detection_via_Cross-Context_Attentive_CVPR_2026_paper.pdf
- Authors: Li, Yuchuan, Motamedi, Azadeh, Kwon, Hyock Ju, Park, Chul B, Kim, Il-Min
- Local PDF: not downloaded

## Linked summary

- [[summaries/1185 - UNI-OOD - Unified Object- and Image-level Out-of-Distribution Detection via Cross-Context Attentive Vision-Language Modeling]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/open-world-recognition|Open-World Recognition]]
- [[concepts/out-of-distribution-detection|Out-of-Distribution Detection]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Out-of-distribution (OOD) detection is a key requirement for reliable deployment in open-world
environments, where a model must recognize inputs that fall outside the semantic scope of known
concepts. While recent advances in vision-language models (VLMs) have achieved strong results in
image-level OOD detection, most methods still assume that each image contains a single dominant
object. This assumption severely limits their applicability to real-world settings where scenes are
naturally composed of multiple objects that each demand independent OOD assessment. Existing
object-level approaches, including the current SOTA method RUNA, remain constrained by coarse global
representations and insufficient modeling of contextual dependencies between objects and their
backgrounds. We propose UNI-OOD, a unified framework that performs both object- and image-level OOD
detection within a single VLM, without requiring prior knowledge of which task is being addressed at
inference time. The key idea is to leverage cross-context attentive modeling that captures
complementary visual and textual semantics. UNI-OOD learns to attend to fine-grained spatial details
within each object, aligns visual and linguistic embeddings to strengthen semantic correspondence,
and models interactions between target objects and their surrounding context. By jointly reasoning
over object-centric and background cues, the framework disentangles informative visual evidence from
spurious correlations and enables a consistent OOD scoring mechanism across different visual
granularities. Extensive experiments on object- and image-level benchmarks demonstrate that UNI-OOD
achieves substantial and consistent improvements over previous approaches, establishing new SOTA
performance in both object-level and image-level OOD detection.

