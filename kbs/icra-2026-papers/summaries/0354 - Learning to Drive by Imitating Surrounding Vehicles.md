---
doc_type: short
full_text: sources/0354 - Learning to Drive by Imitating Surrounding Vehicles.md
---

# 0354. Learning to Drive by Imitating Surrounding Vehicles

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Learning to Drive by Imitating Surrounding Vehicles
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2503.05997v2
- PDF: https://arxiv.org/pdf/2503.05997v2

## Abstract-backed summary

Imitation learning is a promising approach for training autonomous vehicles (AV) to navigate complex
traffic environments by mimicking expert driver behaviors. While existing imitation learning
frameworks focus on leveraging expert demonstrations, they often overlook the potential of
additional complex driving data from surrounding traffic participants. In this paper, we study a
data augmentation strategy that leverages the observed trajectories of nearby vehicles, captured by
the AV's sensors, as additional demonstrations. We introduce a simple vehicle-selection sampling and
filtering strategy that prioritizes informative and diverse driving behaviors, contributing to a
richer dataset for training. We evaluate this idea with a representative learning-based planner on a
large real-world dataset and demonstrate improved performance in complex driving scenarios.
Specifically, the approach reduces collision rates and improves safety metrics compared to the
baseline. Notably, even when using only 10 percent of the original dataset, the method matches or
exceeds the performance of the full dataset. Through ablations, we analyze selection criteria and
show that naive random selection can degrade performance. Our findings highlight the value of
leveraging diverse real-world trajectory data in imitation learning and provide insights into data
augmentation strategies for autonomous driving.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-vehicles|Autonomous Vehicles]]
- [[concepts/promising-approach|Promising Approach]]
- [[concepts/that-leverages|That Leverages]]

## Source note

- [[sources/0354 - Learning to Drive by Imitating Surrounding Vehicles]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yasin Sonmez, Hanna Krasowski, Murat Arcak

