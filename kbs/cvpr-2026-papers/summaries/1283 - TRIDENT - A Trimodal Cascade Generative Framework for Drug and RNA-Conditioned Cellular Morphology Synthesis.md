---
doc_type: short
full_text: sources/1283 - TRIDENT - A Trimodal Cascade Generative Framework for Drug and RNA-Conditioned Cellular Morphology Synthesis.md
---

# 1283. TRIDENT: A Trimodal Cascade Generative Framework for Drug and RNA-Conditioned Cellular Morphology Synthesis

**Source type:** CVPR 2026 accepted paper
**Paper title:** TRIDENT: A Trimodal Cascade Generative Framework for Drug and RNA-Conditioned Cellular Morphology Synthesis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Peng_TRIDENT_A_Trimodal_Cascade_Generative_Framework_for_Drug_and_RNA-Conditioned_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Peng_TRIDENT_A_Trimodal_Cascade_Generative_Framework_for_Drug_and_RNA-Conditioned_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurately modeling the relationship between perturbations, transcriptional responses, and
phenotypic changes is essential for building an AI Virtual Cell (AIVC). However, existing methods
typically constrained to modeling direct associations, such as *Perturbation -> RNA* or
*Perturbation -> Morphology*, overlook the crucial causal link from RNA to morphology. To bridge
this gap, we propose TRIDENT, a cascade generative framework that synthesizes realistic cellular
morphology by conditioning on both the perturbation and the corresponding gene expression profile.
To train and evaluate this task, we construct MorphoGene, a new dataset pairing L1000 gene
expression with Cell Painting images for 98 compounds. TRIDENT significantly outperforms
state-of-the-art approaches, achieving up to 7-fold improvement with strong generalization to unseen
compounds. In a case study on docetaxel, we validate that RNA-guided synthesis accurately produces
the corresponding phenotype. An ablation study further confirms that this RNA conditioning is
essential for the model's high fidelity. By explicitly modeling transcriptome-phenome mapping,
TRIDENT provides a powerful in silico tool and moves us closer to a predictive virtual cell.

## Key concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/talking-head-synthesis|Talking Head Synthesis]]

## Source note

- [[sources/1283 - TRIDENT - A Trimodal Cascade Generative Framework for Drug and RNA-Conditioned Cellular Morphology Synthesis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Peng, Rui, Liu, Ziru, Ye, Lingyuan, Lu, Yuxing, Shi, Boxin, Wang, Jinzhuo

