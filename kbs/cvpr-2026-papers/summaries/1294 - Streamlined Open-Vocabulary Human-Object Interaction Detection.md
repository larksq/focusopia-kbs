---
doc_type: short
full_text: sources/1294 - Streamlined Open-Vocabulary Human-Object Interaction Detection.md
---

# 1294. Streamlined Open-Vocabulary Human-Object Interaction Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Streamlined Open-Vocabulary Human-Object Interaction Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_Streamlined_Open-Vocabulary_Human-Object_Interaction_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_Streamlined_Open-Vocabulary_Human-Object_Interaction_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Open-vocabulary human-object interaction (HOI) detection aims to localize and recognize all
human-object interactions in an image, including those unseen during training. Existing approaches
usually rely on the collaboration between a conventional HOI detector and a Vision-Language Model
(VLM) to recognize unseen HOI categories. However, feature fusion in this paradigm is challenging
due to significant gaps in cross-model representations. To address this issue, we introduce SL-HOI,
a StreamLined open vocabulary HOI detection framework based solely on the powerful DINOv3 model. Our
design leverages the complementary strengths of DINOv3's components: its backbone for fine-grained
localization and its text-aligned vision head for open-vocabulary interaction classification.
Moreover, to facilitate smooth cross-attention between the interaction queries and the vision head's
output, we propose first feeding both the interaction queries and the backbone image tokens into the
vision head, effectively bridging their representation gaps. All DINOv3 parameters in our approach
are frozen, with only a small number of learnable parameters added, allowing a fast adaptation to
the HOI detection task. Extensive experiments show that SL-HOI achieves state-of-the-art performance
on both the SWiG-HOI and HICO-DET benchmarks, demonstrating the effectiveness of our streamlined
model architecture. Code is available at https://github.com/MPI-Lab/SL-HOI.

## Key concepts

- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1294 - Streamlined Open-Vocabulary Human-Object Interaction Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Chang, Liao, Dongliang, Ding, Changxing

