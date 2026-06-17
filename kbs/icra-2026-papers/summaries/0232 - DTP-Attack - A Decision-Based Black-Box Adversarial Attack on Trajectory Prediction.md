---
doc_type: short
full_text: sources/0232 - DTP-Attack - A Decision-Based Black-Box Adversarial Attack on Trajectory Prediction.md
---

# 0232. DTP-Attack: A Decision-Based Black-Box Adversarial Attack on Trajectory Prediction

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** DTP-Attack: A Decision-Based Black-Box Adversarial Attack on Trajectory Prediction
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.26462v1
- PDF: https://arxiv.org/pdf/2603.26462v1

## Abstract-backed summary

Trajectory prediction systems are critical for autonomous vehicle safety, yet remain vulnerable to
adversarial attacks that can cause catastrophic traffic behavior misinterpretations. Existing attack
methods require white-box access with gradient information and rely on rigid physical constraints,
limiting real-world applicability. We propose DTP-Attack, a decision-based black-box adversarial
attack framework tailored for trajectory prediction systems. Our method operates exclusively on
binary decision outputs without requiring model internals or gradients, making it practical for
real-world scenarios. DTP-Attack employs a novel boundary walking algorithm that navigates
adversarial regions without fixed constraints, naturally maintaining trajectory realism through
proximity preservation. Unlike existing approaches, our method supports both intention
misclassification attacks and prediction accuracy degradation. Extensive evaluation on nuScenes and
Apolloscape datasets across state-of-the-art models including Trajectron++ and Grip++ demonstrates
superior performance. DTP-Attack achieves 41 - 81% attack success rates for intention
misclassification attacks that manipulate perceived driving maneuvers with perturbations below 0.45
m, and increases prediction errors by 1.9 - 4.2 for accuracy degradation. Our method consistently
outperforms existing black-box approaches while maintaining high controllability and reliability
across diverse scenarios. These results reveal fundamental vulnerabilities in current trajectory
prediction systems, highlighting urgent needs for robust defenses in safety-critical autonomous
driving applications.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/safety-critical|Safety Critical]]
- [[concepts/trajectory-planning|Trajectory Planning]]

## Source note

- [[sources/0232 - DTP-Attack - A Decision-Based Black-Box Adversarial Attack on Trajectory Prediction]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jiaxiang Li, Jun Yan, Daniel Watzenig, Huilin Yin

