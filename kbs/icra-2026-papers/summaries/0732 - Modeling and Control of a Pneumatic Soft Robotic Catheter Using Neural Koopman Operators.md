---
doc_type: short
full_text: sources/0732 - Modeling and Control of a Pneumatic Soft Robotic Catheter Using Neural Koopman Operators.md
---

# 0732. Modeling and Control of a Pneumatic Soft Robotic Catheter Using Neural Koopman Operators

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Modeling and Control of a Pneumatic Soft Robotic Catheter Using Neural Koopman Operators
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.04118v1
- PDF: https://arxiv.org/pdf/2603.04118v1

## Abstract-backed summary

Catheter-based interventions are widely used for the diagnosis and treatment of cardiac diseases.
Recently, robotic catheters have attracted attention for their ability to improve precision and
stability over conventional manual approaches. However, accurate modeling and control of soft
robotic catheters remain challenging due to their complex, nonlinear behavior. The Koopman operator
enables lifting the original system data into a linear "lifted space", offering a data-driven
framework for predictive control; however, manually chosen basis functions in the lifted space often
oversimplify system behaviors and degrade control performance. To address this, we propose a neural
network-enhanced Koopman operator framework that jointly learns the lifted space representation and
Koopman operator in an end-to-end manner. Moreover, motivated by the need to minimize radiation
exposure during X-ray fluoroscopy in cardiac ablation, we investigate open-loop control strategies
using neural Koopman operators to reliably reach target poses without continuous imaging feedback.
The proposed method is validated in two experimental scenarios: interactive position control and a
simulated cardiac ablation task using an atrium-like cavity. Our approach achieves average errors of
2.1 +- 0.4 mm in position and 4.9 +- 0.6 degrees in orientation, outperforming not only model-based
baselines but also other Koopman variants in targeting accuracy and efficiency. These results
highlight the potential of the proposed framework for advancing soft robotic catheter systems and
improving catheter-based interventions.

## Key concepts

- [[concepts/control-barrier-functions|Control Barrier Functions]]
- [[concepts/control-robotic|Control Robotic]]
- [[concepts/neural-network|Neural Network]]
- [[concepts/predictive-control|Predictive Control]]

## Source note

- [[sources/0732 - Modeling and Control of a Pneumatic Soft Robotic Catheter Using Neural Koopman Operators]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yiyao Yue, Noah Barnes, Lingyun Di, Olivia Young, Ryan D. Sochol, Jeremy D. Brown, Axel Krieger

