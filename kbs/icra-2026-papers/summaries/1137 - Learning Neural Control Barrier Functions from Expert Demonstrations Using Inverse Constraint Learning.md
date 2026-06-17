---
doc_type: short
full_text: sources/1137 - Learning Neural Control Barrier Functions from Expert Demonstrations Using Inverse Constraint Learning.md
---

# 1137. Learning Neural Control Barrier Functions from Expert Demonstrations Using Inverse Constraint Learning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Learning Neural Control Barrier Functions from Expert Demonstrations Using Inverse Constraint Learning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.21560v1
- PDF: https://arxiv.org/pdf/2510.21560v1

## Abstract-backed summary

Safety is a fundamental requirement for autonomous systems operating in critical domains. Control
barrier functions (CBFs) have been used to design safety filters that minimally alter nominal
controls for such systems to maintain their safety. Learning neural CBFs has been proposed as a
data-driven alternative for their computationally expensive optimization-based synthesis. However,
it is often the case that the failure set of states that should be avoided is non-obvious or hard to
specify formally, e.g., tailgating in autonomous driving, while a set of expert demonstrations that
achieve the task and avoid the failure set is easier to generate. We use ICL to train a constraint
function that classifies the states of the system under consideration to safe, i.e., belong to a
controlled forward invariant set that is disjoint from the unspecified failure set, and unsafe ones,
i.e., belong to the complement of that set. We then use that function to label a new set of
simulated trajectories to train our neural CBF. We empirically evaluate our approach in four
different environments, demonstrating that it outperforms existing baselines and achieves comparable
performance to a neural CBF trained with the same data but annotated with ground-truth safety
labels.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/barrier-functions|Barrier Functions]]
- [[concepts/control-barrier|Control Barrier]]
- [[concepts/control-barrier-functions|Control Barrier Functions]]

## Source note

- [[sources/1137 - Learning Neural Control Barrier Functions from Expert Demonstrations Using Inverse Constraint Learning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yuxuan Yang, Hussein Sibai

