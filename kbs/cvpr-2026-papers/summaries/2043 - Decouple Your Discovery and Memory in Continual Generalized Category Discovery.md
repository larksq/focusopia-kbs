---
doc_type: short
full_text: sources/2043 - Decouple Your Discovery and Memory in Continual Generalized Category Discovery.md
---

# 2043. Decouple Your Discovery and Memory in Continual Generalized Category Discovery

**Source type:** CVPR 2026 accepted paper
**Paper title:** Decouple Your Discovery and Memory in Continual Generalized Category Discovery
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_Decouple_Your_Discovery_and_Memory_in_Continual_Generalized_Category_Discovery_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_Decouple_Your_Discovery_and_Memory_in_Continual_Generalized_Category_Discovery_CVPR_2026_paper.pdf

## Abstract-backed summary

Continual Generalized Category Discovery (C-GCD) seeks to incrementally discover new categories from
unlabeled data and memorize old categories' knowledge, fostering model adaptability in real-world
scenarios. Especially, the unlabeled data is from both old and new classes, requiring the model to
recognize previously learned classes while discovering. In response, recent efforts focus on
devising specific frameworks and various anti-forgetting strategies, striving for a typical
stability-plasticity trade-off. Unlike previous studies, in this work, we first revisit these
methods and identify that most of these methods over-protect old classes, hampering the accurate
discovery of novel ones. To address this challenge, we introduce the Decouple Your Discovery and
Memory (DYDM), a dual-branch architecture that decouples the discovery of new classes and the
memorization of old classes. The discovery branch is focused on accurately recognizing new classes,
while the memory branch consolidates all identified categories in a recursive manner and functions
as the inference branch. Importantly, benefiting from the strong knowledge retention ability of the
memory branch, the discovery branch can facilitate the recognition of novel classes from the
unlabeled data, achieving a win-win outcome between plasticity and stability. Extensive experiments
on various datasets and settings demonstrate the superiority of our approach, achieving leads of up
to 9.87%, 7.30%, 3.18%, and 8.25%. Furthermore, our framework can integrate with existing
approaches, consistently enhancing their performance.

## Key concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/generalized-category-discovery|Generalized Category Discovery]]
- [[concepts/open-world-learning|Open-World Learning]]
- [[concepts/open-world-recognition|Open-World Recognition]]

## Source note

- [[sources/2043 - Decouple Your Discovery and Memory in Continual Generalized Category Discovery]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yu, Jiawei, Gao, Zijian, Zhang, Xingxing, Liu, Xuan, Wang, Huaimin, Xu, Kele

