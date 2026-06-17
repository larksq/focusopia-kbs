---
doc_type: short
full_text: sources/1025 - Post-training Feature Pruning for Fundus Images Classification.md
---

# 1025. Post-training Feature Pruning for Fundus Images Classification

**Source type:** CVPR 2026 accepted paper
**Paper title:** Post-training Feature Pruning for Fundus Images Classification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pham_Post-training_Feature_Pruning_for_Fundus_Images_Classification_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pham_Post-training_Feature_Pruning_for_Fundus_Images_Classification_CVPR_2026_paper.pdf

## Abstract-backed summary

Deep neural networks have achieved strong performance in fundus image classification, yet their
flattened feature representations are often highly redundant. Such redundancy can lead to poor
generalization across imaging devices, reduced interpretability, and inefficient use of model
capacity. To address this issue, this study proposes a post-training feature pruning framework,
termed greedy feature pruning (GFP) , which removes weak or redundant dimensions from the flattened
features of trained backbones. GFP employs a greedy build-up process guided by performance metrics
on the training set, constrained by a minimum feature keeping ratio, to identify compact yet
discriminative subsets of features. Experiments are conducted on five public fundus datasets
covering multiple tasks, including diabetic retinopathy detection (DDR, Messidor-2), glaucoma
detection (PAPILA), multi-label classification (ODIR) and multi-class retinal disease classification
(RETINA), using EfficientNetV2, ViT, and CoAtNet as backbones. Results show that GFP consistently
improves AUROC and AUPRC across datasets while reducing the number of flattened features by up to
96%. Feature visualizations and quantitative analyses confirm that GFP enhances the compactness and
separability of latent features. Moreover, cross-dataset evaluation demonstrates that GFP improves
transferability between datasets, indicating better domain robustness. Overall, the proposed GFP
framework provides a simple yet effective approach for compressing feature representations and
improving both discriminability and generalization in fundus image classification.

## Key concepts

- [[concepts/image-editing|Image Editing]]

## Source note

- [[sources/1025 - Post-training Feature Pruning for Fundus Images Classification]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Pham, Van-Nguyen, Le, Duc-Tai, Bum, Junghyun, Choo, Hyunseung

