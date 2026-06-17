---
doc_type: short
full_text: sources/0122 - Is the Modality Gap a Bug or a Feature? A Robustness Perspective.md
---

# 0122. Is the Modality Gap a Bug or a Feature? A Robustness Perspective

**Source type:** CVPR 2026 accepted paper
**Paper title:** Is the Modality Gap a Bug or a Feature? A Robustness Perspective
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chowers_Is_the_Modality_Gap_a_Bug_or_a_Feature_A_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chowers_Is_the_Modality_Gap_a_Bug_or_a_Feature_A_CVPR_2026_paper.pdf

## Abstract-backed summary

Many modern multi-modal models (e.g. CLIP) seek an embedding space in which the two modalities are
aligned. Somewhat surprisingly, almost all existing models show a strong modality gap: the
distribution of images is well-separated from the distribution of texts in the shared embedding
space. Despite a series of recent papers on this topic, it is still not clear why this gap exists
nor whether closing the gap in post-processing will lead to better performance on downstream tasks.
In this paper we show that under certain conditions, minimizing the contrastive loss will lead to a
representation in which the two modalities are separated by a global gap vector that is orthogonal
to the embeddings of both modalities. We also show that under these conditions the modality gap is
monotonically related to robustness: decreasing the gap does not change the clean accuracy of the
models but makes it less likely that a model will change its output when small, semantically
inconsequential changes are made to the input. Our experiments show that for many real-world VLMs we
can significantly increase robustness by a simple post-processing step that moves one modality
towards the mean of the other modality, without any loss to clean accuracy.

## Key concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0122 - Is the Modality Gap a Bug or a Feature? A Robustness Perspective]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chowers, Rhea, Naparstek, Oshri, Barzelay, Udi, Weiss, Yair

