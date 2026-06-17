---
doc_type: source
venue: CVPR 2026
paper_index: 82
---

# 0082. Vocabulary Scaling Law: Tuning Open-vocabulary Predictors for Their Openness

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Vocabulary_Scaling_Law_Tuning_Open-vocabulary_Predictors_for_Their_Openness_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Vocabulary_Scaling_Law_Tuning_Open-vocabulary_Predictors_for_Their_Openness_CVPR_2026_paper.pdf
- Authors: Chen, Ziliang, Li, Yulu, Fang, Liangda, Zhang, Jusheng, Zheng, Yongsen, Guan, Quanlong, Chen, Xipeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/0082 - Vocabulary Scaling Law - Tuning Open-vocabulary Predictors for Their Openness]]

## Concepts

- [[concepts/open-vocabulary-detection|Open-Vocabulary Detection]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Open-vocabulary learning on CLIP provides remarkable generalization on diverse concepts, however,
falters under the realistic streaming open-world evaluations for Stability against distractor
classes and Extensibility to novel classes. Current fine-tuning methods often fail these tests since
they are mainly designed for closed-set conditions, leading to the performance gaps while the target
vocabulary progressively scales. We formalize a "vocabulary scaling law" showing that these openness
measures can be lower-bounded by performance on the full class-name universe, implying that robust
fine-tuning should: (i) account for the entire vocabulary, (ii) tune class-name embeddings rather
than context, and (iii) enforce orthogonality between prompt embeddings including training and
open-set class names. Guided by our analysis, we propose Submodular-Vocabulary Fine-tuning (SVFT), a
bi-level optimization framework that approximates the intractable objective of tuning all class name
embedding by greedily selecting a small, informative subset of class names via constrained
submodular maximization, thus, allows the employment of efficient greedy algorithm for the
near-optimal class-name subset selection to fine-tune CLIP instead of using all open classes. Across
extensive experiments, SVFT consistently improves both stability and extensibility, advancing the
openness and practical robustness of CLIP-based vision-language models.

