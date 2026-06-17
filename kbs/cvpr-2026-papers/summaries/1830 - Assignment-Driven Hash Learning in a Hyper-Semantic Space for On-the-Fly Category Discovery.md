---
doc_type: short
full_text: sources/1830 - Assignment-Driven Hash Learning in a Hyper-Semantic Space for On-the-Fly Category Discovery.md
---

# 1830. Assignment-Driven Hash Learning in a Hyper-Semantic Space for On-the-Fly Category Discovery

**Source type:** CVPR 2026 accepted paper
**Paper title:** Assignment-Driven Hash Learning in a Hyper-Semantic Space for On-the-Fly Category Discovery
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Assignment-Driven_Hash_Learning_in_a_Hyper-Semantic_Space_for_On-the-Fly_Category_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Assignment-Driven_Hash_Learning_in_a_Hyper-Semantic_Space_for_On-the-Fly_Category_CVPR_2026_paper.pdf

## Abstract-backed summary

On-the-fly Category Discovery (OCD) aims to dynamically identify both known and emerging unknown
categories from streaming data, using supervision from only a limited set of labeled classes.
Despite recent progress, our empirical analysis reveals fundamental limitations: existing methods
suffer from cascading feature-to-hash degradation and severe space monopolization by known classes,
fundamentally hindering novel category discovery. To address these coupled challenges, we introduce
a principled two-stage framework.We first construct a Hyper-Semantic Space with dual geometric
subspaces: a Derived Subspace employing parent-derived prototype augmentation to capture intra-class
diversity and enhance inter-class discrimination, and a Calibrated Subspace synthesized through
cross-prototype interpolation to impose distributional constraints and prevent representational
collapse.Within this geometrically-constrained space, we perform Assignment-Driven Hash Learning,
where Flexible Prototype Assignment (FPA) models intra-class variations and enhances inter-class
separation, alongside Binary Hash Regularization (BHR) to enforce compact and discriminative hash
representations. Our framework serves as a plug-and-play module, consistently improving
state-of-the-art OCD methods across fine-grained benchmarks. Code will be released upon acceptance.

## Key concepts

- [[concepts/open-world-recognition|Open-World Recognition]]

## Source note

- [[sources/1830 - Assignment-Driven Hash Learning in a Hyper-Semantic Space for On-the-Fly Category Discovery]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Kaibing, Wang, Yucheng, Luo, Tingzhang

