---
doc_type: short
full_text: sources/0463 - Distributed Virtual Model Control for Scalable Human-Robot Collaboration in Shared Workspace.md
---

# 0463. Distributed Virtual Model Control for Scalable Human-Robot Collaboration in Shared Workspace

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Distributed Virtual Model Control for Scalable Human-Robot Collaboration in Shared Workspace
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.17415v1
- PDF: https://arxiv.org/pdf/2602.17415v1

## Abstract-backed summary

We present a decentralized, agent agnostic, and safety-aware control framework for human-robot
collaboration based on Virtual Model Control (VMC). In our approach, both humans and robots are
embedded in the same virtual-component-shaped workspace, where motion is the result of the
interaction with virtual springs and dampers rather than explicit trajectory planning. A
decentralized, force-based stall detector identifies deadlocks, which are resolved through
negotiation. This reduces the probability of robots getting stuck in the block placement task from
up to 61.2% to zero in our experiments. The framework scales without structural changes thanks to
the distributed implementation: in experiments we demonstrate safe collaboration with up to two
robots and two humans, and in simulation up to four robots, maintaining inter-agent separation at
around 20 cm. Results show that the method shapes robot behavior intuitively by adjusting control
parameters and achieves deadlock-free operation across team sizes in all tested scenarios.

## Key concepts

- [[concepts/aware-control|Aware Control]]
- [[concepts/planning-control|Planning Control]]
- [[concepts/robot-collaboration|Robot Collaboration]]
- [[concepts/robot-control|Robot Control]]

## Source note

- [[sources/0463 - Distributed Virtual Model Control for Scalable Human-Robot Collaboration in Shared Workspace]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yi Zhang, Omar Faris, Chapa Sirithunge, Kai-Fung Chu, Fumiya Iida, Fulvio Forni

