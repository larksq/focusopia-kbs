---
doc_type: short
full_text: sources/2941 - IVAAN - Instance-level Vision-Language Alignment via Attribute-Guided Text Prompts Generation for Nuclei Analysis.md
---

# 2941. IVAAN: Instance-level Vision-Language Alignment via Attribute-Guided Text Prompts Generation for Nuclei Analysis

**Source type:** CVPR 2026 accepted paper
**Paper title:** IVAAN: Instance-level Vision-Language Alignment via Attribute-Guided Text Prompts Generation for Nuclei Analysis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jeong_IVAAN_Instance-level_Vision-Language_Alignment_via_Attribute-Guided_Text_Prompts_Generation_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jeong_IVAAN_Instance-level_Vision-Language_Alignment_via_Attribute-Guided_Text_Prompts_Generation_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Nuclei instance segmentation and classification are fundamental but remain challenging in pathology
due to severe class imbalance and organ- and stain-induced variability. While vision-language
approaches can inject explicit semantic cues that reduce spurious contextual bias under imbalance,
the absence of instance level textual annotations has limited their utility for nucleus-level
analysis. We introduce an instance-level vision-language framework that derives attribute-guided
textual descriptions from ground-truth masks. We then align visual representations with these
semantic text anchors via contrastive learning, coupling morphology with semantics at the instance
level. To capture intra-class variations while maintaining organ-consistent class semantics, we
learn multiple class-specific tokens that act as prototypes representing diverse submodes within a
class, summarizing morphologically similar nuclei. Our approach improves both segmentation and
classification without manual text labels, indicating that language-guided instance alignment
combined with prototype-based semantic feedback yields more discriminative and generalizable nuclei
representations.

## Key concepts

- [[concepts/histopathology-image-analysis|Histopathology Image Analysis]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2941 - IVAAN - Instance-level Vision-Language Alignment via Attribute-Guided Text Prompts Generation for Nuclei Analysis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jeong, Jaehoon, Hu, Yi, Kim, Soopil, Jang, Jongseong, Lee, Soonyoung, Park, Sang Hyun

