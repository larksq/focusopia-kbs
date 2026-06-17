---
doc_type: short
full_text: sources/1348 - Concept-Guided Fine-Tuning - Steering ViTs away from Spurious Correlations to Improve Robustness.md
---

# 1348. Concept-Guided Fine-Tuning: Steering ViTs away from Spurious Correlations to Improve Robustness

**Source type:** CVPR 2026 accepted paper
**Paper title:** Concept-Guided Fine-Tuning: Steering ViTs away from Spurious Correlations to Improve Robustness
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Elisha_Concept-Guided_Fine-Tuning_Steering_ViTs_away_from_Spurious_Correlations_to_Improve_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Elisha_Concept-Guided_Fine-Tuning_Steering_ViTs_away_from_Spurious_Correlations_to_Improve_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision Transformers (ViTs) often degrade under distribution shifts because they rely on spurious
correlations, such as background cues, rather than semantically meaningful features. Existing
regularization methods, typically relying on simple foreground-background masks, which fail to
capture the fine-grained semantic concepts that define an object (e.g., "long beak" and "wings" for
a "bird"). As a result, these methods provide limited robustness to distribution shifts. To address
this limitation, we introduce a novel finetuning framework that steers model reasoning toward
concept-level semantics. Our approach optimizes the model's internal relevance maps to align with
spatially grounded concept masks. These masks are generated automatically, without manual
annotation: class-relevant concepts are first proposed using an LLM-based, label-free method, and
then segmented using a VLM. The finetuning objective aligns relevance with these concept regions
while simultaneously suppressing focus on spurious background areas. Notably, this process requires
only a minimal set of images and uses half of the dataset classes. Extensive experiments on five
out-of-distribution benchmarks demonstrate that our method improves robustness across multiple
ViT-based models. Furthermore, we show that the resulting relevance maps exhibit stronger alignment
with semantic object parts, offering a scalable path toward more robust and interpretable vision
models. Finally, we confirm that concept-guided masks provide more effective supervision for model
robustness than conventional segmentation maps, supporting our central hypothesis.

## Key concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]

## Source note

- [[sources/1348 - Concept-Guided Fine-Tuning - Steering ViTs away from Spurious Correlations to Improve Robustness]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Elisha, Yehonatan, Barkan, Oren, Koenigstein, Noam

