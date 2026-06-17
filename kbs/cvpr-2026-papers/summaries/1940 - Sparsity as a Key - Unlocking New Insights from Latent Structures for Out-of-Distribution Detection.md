---
doc_type: short
full_text: sources/1940 - Sparsity as a Key - Unlocking New Insights from Latent Structures for Out-of-Distribution Detection.md
---

# 1940. Sparsity as a Key: Unlocking New Insights from Latent Structures for Out-of-Distribution Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Sparsity as a Key: Unlocking New Insights from Latent Structures for Out-of-Distribution Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Oh_Sparsity_as_a_Key_Unlocking_New_Insights_from_Latent_Structures_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Oh_Sparsity_as_a_Key_Unlocking_New_Insights_from_Latent_Structures_CVPR_2026_paper.pdf

## Abstract-backed summary

Sparse Autoencoders (SAEs) have demonstrated significant success in interpreting Large Language
Models (LLMs) by decomposing dense representations into sparse, semantic components. However, their
potential for analyzing Vision Transformers (ViTs) remains largely under-explored. In this work, we
present the first application of SAEs to the ViT [CLS] token for out-of-distribution (OOD)
detection, addressing the limitation of existing methods that rely on entangled feature
representations. We propose a novel framework utilizing a Top-k SAE to disentangle the dense [CLS]
features into a structured latent space. Through this analysis, we reveal that in-distribution (ID)
data exhibits consistent, class-specific activation patterns, which we formalize as Class Activation
Profiles (CAPs). Our study uncovers a key structural invariant: while ID samples preserve a stable
pattern within CAPs, OOD samples systematically disrupt this structure. Leveraging this insight, we
introduce a scoring function based on the divergence of core energy profiles to quantify the
deviation from ideal activation profiles. Our method achieves strong results on the FPR95
metric--critical for safety-sensitive applications--across multiple benchmarks, while also achieving
competitive AUROC. Overall, our findings demonstrate that the sparse, disentangled features revealed
by SAEs can serve as a powerful, interpretable tool for robust OOD detection in vision models.

## Key concepts

- [[concepts/out-of-distribution-detection|Out-of-Distribution Detection]]

## Source note

- [[sources/1940 - Sparsity as a Key - Unlocking New Insights from Latent Structures for Out-of-Distribution Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Oh, Ahyoung, Shin, Wonseok, Kim, Songkuk

