---
doc_type: short
full_text: sources/1064 - OMCL - Open-Vocabulary Monte Carlo Localization.md
---

# 1064. OMCL: Open-Vocabulary Monte Carlo Localization

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** OMCL: Open-Vocabulary Monte Carlo Localization
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2512.15557v2
- PDF: https://arxiv.org/pdf/2512.15557v2

## Abstract-backed summary

Robust robot localization is an important prerequisite for navigation, but it becomes challenging
when the map and robot measurements are obtained from different sensors. Prior methods are often
tailored to specific environments, relying on closed-set semantics or fine-tuned features. In this
work, we extend Monte Carlo Localization with vision-language features, allowing OMCL to robustly
compute the likelihood of visual observations given a camera pose and a 3D map created from posed
RGB-D images or aligned point clouds. These open-vocabulary features enable us to associate
observations and map elements from different modalities, and to natively initialize global
localization through natural language descriptions of nearby objects. We evaluate our approach using
Matterport3D and Replica for indoor scenes and demonstrate generalization on SemanticKITTI for
outdoor scenes.

## Key concepts

- [[concepts/localization-mapping|Localization Mapping]]
- [[concepts/natural-language|Natural Language]]
- [[concepts/open-vocabulary|Open Vocabulary]]
- [[concepts/point-clouds|Point Clouds]]

## Source note

- [[sources/1064 - OMCL - Open-Vocabulary Monte Carlo Localization]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Evgenii Kruzhkov, Raphael Memmesheimer, Sven Behnke

